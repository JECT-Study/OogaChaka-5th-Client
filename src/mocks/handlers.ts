import { authHandlers } from './handlers/auth';
import { characterApiHandlers } from './handlers/character';
import { childMissionHandlers, missionCompletionHandlers } from './handlers/childMission';
import { familyHandlers } from './handlers/family';
import { marketHandlers } from './handlers/market';
import { missionHandlers } from './handlers/mission';
import { userHandlers } from './handlers/user';

export const handlers = [
  ...authHandlers,
  ...userHandlers,
  ...familyHandlers,
  ...missionCompletionHandlers,
  ...missionHandlers,
  ...characterApiHandlers,
  ...marketHandlers,
  ...childMissionHandlers,
];
