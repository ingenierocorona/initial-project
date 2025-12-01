import { redirect } from "next/navigation";

export default function Page() {
  // En cuanto el usuario entra a la raíz "/", Next.js lo redirige al dashboard.
  // Esto evita tener una página de "Bienvenida" vacía y lleva directo a la acción.
  redirect("/dashboard");
}