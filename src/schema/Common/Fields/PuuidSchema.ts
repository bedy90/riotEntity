import { z } from 'zod';

/**
 * Schéma Zod pour un champ `puuid` isolé, hors DTO complet.
 *
 * Bornes reprises telles que documentées sur `IAccountDTO_v1.puuid`
 * (@minLength 78 @maxLength 78), seule source commune pour ce champ.
 */
export const PuuidSchema = z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
    .length(78, { message: 'puuid : Must be 78 characters long' })
    .nonempty({ message: 'puuid is required' });
