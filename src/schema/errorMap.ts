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
 *
 * `zod` est une dépendance normale (pas peer) : une appli hôte qui importe
 * `@bedy90/riotentity` ET construit ses propres schémas Zod avec la même instance
 * du module partage le même `z.config()` global (`Object.assign` sur un objet
 * module-scope, voir zod/v4/core/core.js) — ses schémas, sans rapport avec
 * riotEntity, hériteraient aussi de ces messages. On ne peut pas éliminer ce
 * partage sans abandonner la map globale elle-même (voir le test dédié : chaque
 * schéma de la librairie la reçoit par défaut, y compris un schéma Zod construit
 * hors de ce module). On évite au moins le pire cas : si l'appli hôte a déjà
 * configuré son propre `customError` avant cet import, on ne l'écrase pas — on
 * ne l'utilise qu'en repli, pour les cas que notre map ne couvre pas.
 */
const previousCustomError = z.config().customError;

z.config({
    customError: (issue) => {
        const field = issue.path && issue.path.length > 0
            ? String(issue.path[issue.path.length - 1])
            : 'value';

        switch (issue.code) {
            case 'invalid_type': {
                if (issue.input === undefined) {
                    return `${field} is required`;
                }
                const article = /^[aeiou]/i.test(issue.expected) ? 'an' : 'a';
                return `not ${article} ${issue.expected}`;
            }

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

        // Pas de règle générique pour ce cas : on laisse d'abord sa chance à la config
        // préexistante de l'hôte (si présente), puis Zod retombe sur config().localeError
        // et son message par défaut.
        return previousCustomError?.(issue);
    },
});
