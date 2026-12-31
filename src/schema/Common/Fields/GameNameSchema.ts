import { z } from 'zod';

/**
 * Schéma Zod pour un champ `gameName` isolé, hors DTO complet.
 *
 * Bornes reprises telles que documentées sur `IAccountDTO_v1.gameName`
 * (@minLength 3 @maxLength 16, non documentées officiellement par l'API,
 * confirmées empiriquement — vérifié 2026-12-21).
 */
export const GameNameSchema = z.string({ error: (issue) => issue.input === undefined ? 'gameName is required' : 'not a string' })
    .min(3, { message: 'gameName : Must be 3 or more characters long' })
    .max(16, { message: 'gameName : Must be 16 or fewer characters long' })
    .nonempty({ message: 'gameName is required' });
