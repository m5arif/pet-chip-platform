// packages/shared/validators.ts
import { z } from 'zod';

export const chipSchema = z.object({
  id: z.string().length(15).regex(/^\d{15}$/), // ISO 11784 format
  animalId: z.string().uuid(),
  clinicId: z.string().uuid(),
}).refine((data) => {
  // Uzbekistan Code Check (e.g., 985) 
  return data.id.startsWith('985');
}, {
  message: "Chip must start with Uzbekistan code (985)",
  path: ['id']
});
