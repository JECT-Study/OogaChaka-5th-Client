import { authHandlers } from './handlers/auth';
import { characterApiHandlers, gachaHandlers } from './handlers/character';
import { childMissionHandlers, missionCompletionHandlers } from './handlers/childMission';
import { familyHandlers } from './handlers/family';
import { marketHandlers } from './handlers/market';
import { missionHandlers } from './handlers/mission';
import { userHandlers } from './handlers/user';

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

const realApiMocks = [
  ...userHandlers,
  ...familyHandlers,
  ...missionCompletionHandlers,
  ...missionHandlers,
  ...characterApiHandlers,
  ...marketHandlers,
];

export const handlers = [
  ...authHandlers,
  ...(USE_MOCK ? realApiMocks : []),
  ...childMissionHandlers,
  ...gachaHandlers,
];
