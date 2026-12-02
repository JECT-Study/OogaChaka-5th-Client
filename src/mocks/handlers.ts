import { authHandlers } from './handlers/auth';
import { familyHandlers } from './handlers/family';
import { marketHandlers } from './handlers/market';
import { userHandlers } from './handlers/user';

export const handlers = [...authHandlers, ...userHandlers, ...familyHandlers, ...marketHandlers];
