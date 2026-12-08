// Vendored from IdleOn Toolbox (https://github.com/Morta1/IdleonToolbox) @ 8668c702cad8b23107c609c6575dcabb50ee6288.
// Copyright (C) Morta1 and IdleOn Toolbox contributors. GPL-3.0-only; see vendor/LICENSE.
// Copied unmodified by IdleOn Forge's scripts/sync.sh; UI-coupled imports are redirected to shims/ at build time.
import { masterclassDescriptor } from './masterclass';
import { GOAL_ROUTES } from '../routes';

export default masterclassDescriptor({
  system: 'compass',
  label: 'Compass',
  route: GOAL_ROUTES.compass,
  list: ({ account }) => (account?.compass?.upgrades ?? []).filter(({ description }) => description !== 'Titan_doesnt_exist'),
  icon: (row) => `data/CompassUpg${row.baseIconIndex >= 0 ? row.baseIconIndex + 106 : row.index}`
});
