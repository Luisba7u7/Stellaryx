import { z } from 'zod';

export const schemaRegister = z.object({
  name: z.string().trim().min(2, "Escribe al menos 2 caracteres."),
  email: z.string().trim().email("Escribe un correo válido."),
  password: z.string().min(8, "Usa al menos 8 caracteres."),
});