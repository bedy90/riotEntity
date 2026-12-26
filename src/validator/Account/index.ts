// // import { ActiveShardValidator as ActiveShardValidator_v1 } from './v1/ActiveShardValidator';
// import { AccountValidator as AccountValidator_v1 } from './v1/AccountValidator';

// export {
//     AccountValidator_v1,
// };

// // export type ActiveShardValidator = ActiveShardValidator_v1;
// export type AccountValidator = AccountValidator_v1;


import { AccountValidator as AccountValidator_v1 } from './v1/AccountValidator.js';
import { AccountRegionValidator as AccountRegionValidator_v1 } from './v1/AccountRegionValidator.js';
import { ActiveShardValidator as ActiveShardValidator_v1 } from './v1/ActiveShardValidator.js';

export {
    AccountValidator_v1,
    AccountRegionValidator_v1,
    ActiveShardValidator_v1,
};

export const AccountValidator = AccountValidator_v1;
export const AccountRegionValidator = AccountRegionValidator_v1;
export const ActiveShardValidator = ActiveShardValidator_v1;