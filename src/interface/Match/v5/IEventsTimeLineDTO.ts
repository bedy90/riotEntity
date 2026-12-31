/**
 * Interface IEventsTimeLineDTO
 *
 * @namespace Match
 * @version v5
 * @name IEventsTimeLineDTO
 * @strict
 * @remarks Riot documente seulement 3 champs communs à tous les évènements de timeline
 * (`timestamp`, `realTimestamp`, `type`) ; chaque `type` d'évènement ajoute en pratique ses propres
 * champs non documentés par la doc officielle (ex. `CHAMPION_KILL`, `ITEM_PURCHASED`, ...). On ne
 * modélise ici que le socle commun documenté par Riot, comme pour les autres DTO de ce module.
 */
export interface IEventsTimeLineDTO_v5 {
    timestamp: bigint;

    realTimestamp: bigint;

    type: string;
}
