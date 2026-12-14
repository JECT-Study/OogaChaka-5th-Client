import { marketHandlers } from './handlers/market';
import { missionHandlers } from './handlers/mission';

export const handlers = [...marketHandlers, ...missionHandlers];
