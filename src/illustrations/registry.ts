import type { ComponentType } from 'react';
import { tuDuyIllus } from './tu-duy';
import { triNhoIllus } from './tri-nho';
import { camXucIllus } from './cam-xuc';
import { xaHoiIllus } from './xa-hoi';
import { dongLucIllus } from './dong-luc';

/** Hình minh họa của mọi khái niệm, theo id. */
export const illustrations: Record<string, ComponentType> = {
  ...tuDuyIllus,
  ...triNhoIllus,
  ...camXucIllus,
  ...xaHoiIllus,
  ...dongLucIllus,
};
