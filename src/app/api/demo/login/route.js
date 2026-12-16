import { NextResponse } from "next/server";
import { esDemo, credencialesDemo } from "@/lib/demo/config";
import { restablecerUsuarioDemo } from "@/lib/demo/reiniciar";
import { getSupabaseServerClient } from "@/lib/supabase/server";

const credencialesInvalidas = (error) =>
  error?.code === "invalid_credentials" || /invalid login credentials/i.test(error?.message ?? "");

export const dynamic = "force-dynamic";

// POST /api/demo/login
// Solo en la demo pública: inicia sesión con el usuario demo desde el servidor.
// La sesión queda en las cookies y las credenciales nunca llegan al navegador.
export async function POST() {
  if (!esDemo()) return new NextResponse(null, { status: 404 });

  try {
    const supabase = await getSupabaseServerClient();
    let { error } = await supabase.auth.signInWithPassword(credencialesDemo());
    if (credencialesInvalidas(error)) {
      // Alguien cambió la contraseña o el email del usuario demo: se restablece y se reintenta,
      // para que la demo no quede cerrada hasta el reinicio diario.
      await restablecerUsuarioDemo();
      ({ error } = await supabase.auth.signInWithPassword(credencialesDemo()));
    }
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Ingreso a la demo falló", err);
    return NextResponse.json(
      { message: "No se pudo entrar a la demo en este momento. Probá de nuevo en unos minutos." },
      { status: 503 }
    );
  }
}
