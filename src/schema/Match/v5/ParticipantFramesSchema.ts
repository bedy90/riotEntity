import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ParticipantFrameSchema_v5 } from './ParticipantFrameSchema.js';

/**
 * @remarks `z.record()` (et non `z.map()`) : la réponse Riot est du JSON désérialisé, donc un objet
 * JS simple à l'exécution, jamais une vraie instance `Map` — voir `IParticipantFramesDTO_v5` pour
 * la justification complète.
 */
export const ParticipantFramesSchema_v5 = z.record(z.string(), ParticipantFrameSchema_v5) satisfies z.ZodType<Interfaces.IParticipantFramesDTO_v5>;
