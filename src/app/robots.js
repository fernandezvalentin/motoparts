// Todo permitido: LinkedIn, WhatsApp y otros respetan robots.txt al armar la vista previa de un link
// (título, descripción e imagen /og.png). Las pantallas internas igual piden iniciar sesión.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
  };
}
