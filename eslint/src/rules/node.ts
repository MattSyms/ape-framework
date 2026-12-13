import type { Rules } from '../Rules.js'

const nodeRules: Rules<'node/'> = {
  'node/callback-return': [
    'error',
  ],
  'node/exports-style': 'off',
  'node/file-extension-in-import': [
    'error',
  ],
  'node/global-require': 'off',
  'node/handle-callback-err': [
    'error',
  ],
  'node/hashbang': [
    'error',
  ],
  'node/no-callback-literal': [
    'error',
  ],
  'node/no-deprecated-api': [
    'error',
  ],
  'node/no-exports-assign': [
    'error',
  ],
  'node/no-extraneous-import': 'off',
  'node/no-extraneous-require': 'off',
  'node/no-missing-import': 'off',
  'node/no-missing-require': 'off',
  'node/no-mixed-requires': 'off',
  'node/no-new-require': 'off',
  'node/no-path-concat': [
    'error',
  ],
  'node/no-process-env': 'off',
  'node/no-process-exit': [
    'error',
  ],
  'node/no-restricted-import': 'off',
  'node/no-restricted-require': 'off',
  'node/no-sync': 'off',
  'node/no-top-level-await': 'off',
  'node/no-unpublished-bin': 'off',
  'node/no-unpublished-import': 'off',
  'node/no-unpublished-require': 'off',
  'node/no-unsupported-features/es-builtins': [
    'error',
  ],
  'node/no-unsupported-features/es-syntax': [
    'error',
  ],
  'node/no-unsupported-features/node-builtins': [
    'error',
  ],
  'node/prefer-global/buffer': 'off',
  'node/prefer-global/console': 'off',
  'node/prefer-global/crypto': 'off',
  'node/prefer-global/process': 'off',
  'node/prefer-global/text-decoder': 'off',
  'node/prefer-global/text-encoder': 'off',
  'node/prefer-global/timers': 'off',
  'node/prefer-global/url': 'off',
  'node/prefer-global/url-search-params': 'off',
  'node/prefer-import/assert-strict': [
    'error',
  ],
  'node/prefer-node-protocol': [
    'error',
  ],
  'node/prefer-process-get-builtin-module': 'off',
  'node/prefer-promises/dns': [
    'error',
  ],
  'node/prefer-promises/fs': [
    'error',
  ],
  'node/process-exit-as-throw': [
    'error',
  ],
  'node/require-child-process-timeout': [
    'error',
  ],
}

export {
  nodeRules,
}
