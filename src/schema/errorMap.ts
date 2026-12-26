import { z } from 'zod';

/**
 * Error map Zod globale pour RiotEntity.
 *
 * Centralise la formulation des messages de validation (requis / type / longueur)
 * en un seul endroit, pour tous les schémas de la librairie, afin d'éliminer le
 * risque de dérive entre schémas écrits/générés séparément
 * (ex. « puuid is required » vs « PUUID is require » vs « puuid is mandatory »).
 *
 * Priorité Zod (voir finalizeIssue, zod/v4/core/util.js) : un message local
 * (`.min(n, { message: '...' })`, `{ error: ... }` sur un champ précis) garde
 * toujours priorité sur cette map globale — elle ne s'applique qu'aux champs qui
 * n'ont pas de message explicite.
 */
z.config({
    customError: (issue) => {
        const field = issue.path && issue.path.length > 0
            ? String(issue.path[issue.path.length - 1])
            : 'value';

        switch (issue.code) {
            case 'invalid_type':
                return issue.input === undefined
                    ? `${field} is required`
                    : `not a ${issue.expected}`;

            case 'too_small':
                if (issue.origin === 'string') {
                    if (issue.exact) {
                        return `${field} : Must be ${issue.minimum} characters long`;
                    }
                    if (issue.minimum === 1) {
                        // .nonempty()/.min(1) sur une chaîne équivaut, dans ces schémas, à « requis »
                        return `${field} is required`;
                    }
                    return `${field} : Must be ${issue.minimum} or more characters long`;
                }
                break;

            case 'too_big':
                if (issue.origin === 'string') {
                    return issue.exact
                        ? `${field} : Must be ${issue.maximum} characters long`
                        : `${field} : Must be ${issue.maximum} or fewer characters long`;
                }
                break;
        }

        // Pas de règle générique pour ce cas : on laisse Zod retomber sur
        // config().localeError puis son message par défaut.
        return undefined;
    },
});
