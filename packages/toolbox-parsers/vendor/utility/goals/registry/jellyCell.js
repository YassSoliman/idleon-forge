// Vendored from IdleOn Toolbox (https://github.com/Morta1/IdleonToolbox) @ 8668c702cad8b23107c609c6575dcabb50ee6288.
// Copyright (C) Morta1 and IdleOn Toolbox contributors. GPL-3.0-only; see vendor/LICENSE.
// Copied unmodified by IdleOn Forge's scripts/sync.sh; UI-coupled imports are redirected to shims/ at build time.
import { GOAL_ROUTES } from '../routes';
import { stableText, withUniqueNames } from './names';

export default {
  system: 'jellyCell',
  label: 'Jelly cells',
  entryLabel: 'jelly cell',
  scope: 'account',
  route: GOAL_ROUTES.jellyCell,
  list: ({ account }) => withUniqueNames(account?.jellyOperator?.cells ?? [], (row) => stableText(row.name)),
  key: (row) => String(row.index),
  name: (row) => row.goalName,
  icon: (row) => `data/JellyUnit${row.index}`,
  metrics: {
    level: { label: 'Level', noun: 'level', value: (row) => row.level ?? 0 }
  }
};
