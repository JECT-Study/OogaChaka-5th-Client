import { authHandlers } from './handlers/auth';
import { characterHandlers } from './handlers/character';
import { childHandlers } from './handlers/child';
import { childMissionHandlers } from './handlers/childMission';
import { familyHandlers } from './handlers/family';
import { marketHandlers } from './handlers/market';
import { missionHandlers } from './handlers/mission';
import { userHandlers } from './handlers/user';

export const handlers = [
  ...authHandlers,
  ...userHandlers,
  ...familyHandlers,
  ...childHandlers,
  ...childMissionHandlers,
  ...characterHandlers,
  ...marketHandlers,
  ...missionHandlers,
];
