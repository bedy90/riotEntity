import { z } from 'zod';

/**
 * Schéma Zod pour un champ `tagLine` isolé, hors DTO complet.
 *
 * Bornes reprises telles que documentées sur `IAccountDTO_v1.tagLine`
 * (@minLength 3 @maxLength 5, non documentées officiellement par l'API,
 * confirmées empiriquement — vérifié 2026-12-21).
 */
export const TagLineSchema = z.string({ error: (issue) => issue.input === undefined ? 'tagLine is required' : 'not a string' })
    .min(3, { message: 'tagLine : Must be 3 or more characters long' })
    .max(5, { message: 'tagLine : Must be 5 or fewer characters long' })
    .nonempty({ message: 'tagLine is required' });
