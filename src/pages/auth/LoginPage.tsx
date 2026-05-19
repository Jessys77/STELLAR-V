import { motion } from "framer-motion";
import { Loader2, LogIn } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoCredentials } from "@/data/mock/accounts";
import { roleBasePath, roleLabels } from "@/data/mock/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { useAppStore } from "@/store/useAppStore";
import { roleAccentClass } from "@/utils/role";
import { cn } from "@/lib/utils";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((s) => s.login);
  const setActiveRole = useAppStore((s) => s.setActiveRole);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const from = (location.state as { from?: string } | null)?.from;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Simula latencia de red
    await new Promise((r) => setTimeout(r, 500));

    const result = login(email, password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    const user = useAuthStore.getState().user!;
    setActiveRole(user.role);
    const destination = from?.startsWith(`/${user.role}`) ? from : roleBasePath[user.role];
    navigate(destination, { replace: true });
  };

  const fillDemo = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <div
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground"
            aria-hidden
          >
            E
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">ESTELLAR</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gestor escolar — inicia sesión para continuar
          </p>
        </div>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Iniciar sesión</CardTitle>
            <CardDescription>
              Usa una cuenta de demostración o las credenciales de prueba.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo institucional</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="usuario@estellar.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <LogIn className="h-4 w-4" aria-hidden />
                )}
                {loading ? "Entrando..." : "Entrar"}
              </Button>
            </form>

            <div className="mt-6">
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Cuentas de prueba
              </p>
              <div className="grid gap-2">
                {demoCredentials.map((demo) => (
                  <button
                    key={demo.email}
                    type="button"
                    onClick={() => fillDemo(demo.email, demo.password)}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-left text-sm transition hover:scale-[1.01] focus-visible:ring-2 focus-visible:ring-ring",
                      roleAccentClass[demo.role],
                    )}
                  >
                    <span className="font-medium">{roleLabels[demo.role]}</span>
                    <span className="mt-0.5 block text-xs opacity-80">{demo.email}</span>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Simulación local — sin backend. {/* TODO: OAuth / JWT */}
        </p>
      </motion.div>
    </div>
  );
}
