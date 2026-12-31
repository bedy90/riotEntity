import { Interfaces } from '../../../index.js';

/**
 * Interface IParticipantFramesDTO
 *
 * @namespace Match
 * @version v5
 * @name IParticipantFramesDTO
 * @remarks Riot renvoie un objet JS simple (JSON désérialisé) dont les clés sont les
 * `participantId` en string ("1" à "10", voire plus en mode non-standard) et les valeurs des
 * `ParticipantFrameDto` — modélisé en `Record` (et non `Map`), même convention que
 * `IChallengeConfigInfoDTO_v1.localizedNames` (voir ce fichier pour la justification : `z.map()`
 * rejette un objet JS simple, seul `z.record()` l'accepte).
 */
export type IParticipantFramesDTO_v5 = Record<string, Interfaces.IParticipantFrameDTO_v5>;
