import { Declarations } from '../../../index.js';

/**
 * Interface TFT - ITraitDTO
 *
 * @namespace TFT_Match
 * @version v1
 * @name ITraitDTO
 * @prefix TFT_
 * @strict
 */
export interface ITraitDTO_v1 {
    /**
     * 	Trait name.
     */
    name: string;

    /**
     * Number of units with this trait.
     */
    num_units: number;

    /**
     * 	Current style for this trait. (0 = No style, 1 = Bronze, 2 = Silver, 3 = Gold, 4 = Chromatic)
     * @remarks `Declarations.TraitStyle` (enum centralisé, réutilisable) ; `| number` reste permissif
     * si Riot ajoute une valeur non listée. Le schéma utilise `z.enum()` — `ts-to-zod` ne peut
     * pas valider ce champ (limitation de l'outil sur les types importés d'un autre fichier, voir
     * `ts-to-zod.config.cjs`, entrée `TraitSchema`, `skipValidation: true`).
     */
    style: Declarations.TraitStyle | number;
    /**
     * 	Current active tier for the trait.
     */
    tier_current: number;
    /**
     * Total tiers for the trait.
     */
    tier_total: number;

}
