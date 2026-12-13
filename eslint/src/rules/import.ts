import type { Rules } from '../Rules.js'

const importRules: Rules<'import/'> = {
  'import/avoid-barrel-files': [
    'error',
  ],
  'import/avoid-importing-barrel-files': 'off',
  'import/avoid-namespace-import': 'off',
  'import/avoid-re-export-all': [
    'error',
  ],
  'import/consistent-type-specifier-style': [
    'error',
    'prefer-top-level',
  ],
  'import/default': [
    'error',
  ],
  'import/dynamic-import-chunkname': 'off',
  'import/export': [
    'error',
  ],
  'import/exports-last': [
    'error',
  ],
  'import/extensions': 'off',
  'import/first': [
    'error',
  ],
  'import/group-exports': [
    'error',
  ],
  'import/max-dependencies': 'off',
  'import/named': [
    'error',
  ],
  'import/namespace': [
    'error',
  ],
  'import/newline-after-import': [
    'error',
  ],
  'import/no-absolute-path': [
    'error',
  ],
  'import/no-amd': [
    'error',
  ],
  'import/no-anonymous-default-export': [
    'error',
  ],
  'import/no-commonjs': [
    'error',
  ],
  'import/no-cycle': [
    'error',
  ],
  'import/no-default-export': 'off',
  'import/no-deprecated': [
    'error',
  ],
  'import/no-duplicates': [
    'error',
  ],
  'import/no-dynamic-require': [
    'error',
  ],
  'import/no-empty-named-blocks': [
    'error',
  ],
  'import/no-extraneous-dependencies': [
    'error',
  ],
  'import/no-import-module-exports': [
    'error',
  ],
  'import/no-internal-modules': 'off',
  'import/no-mutable-exports': [
    'error',
  ],
  'import/no-named-as-default': [
    'error',
  ],
  'import/no-named-as-default-member': [
    'error',
  ],
  'import/no-named-default': [
    'error',
  ],
  'import/no-named-export': 'off',
  'import/no-namespace': [
    'error',
  ],
  'import/no-nodejs-modules': 'off',
  'import/no-relative-packages': 'off',
  'import/no-relative-parent-imports': 'off',
  'import/no-rename-default': [
    'error',
    {
      whitelist: [
        '@stylistic/eslint-plugin',
        'eslint-plugin-import-x',
        'eslint-plugin-vue',
        'typescript-eslint',
        'vue-eslint-parser',
      ],
    },
  ],
  'import/no-restricted-paths': 'off',
  'import/no-self-import': [
    'error',
  ],
  'import/no-self-package-import': [
    'error',
  ],
  'import/no-unassigned-import': 'off',
  'import/no-unresolved': [
    'error',
  ],
  'import/no-unused-modules': 'off',
  'import/no-useless-path-segments': [
    'error',
  ],
  'import/no-webpack-loader-syntax': [
    'error',
  ],
  'import/order': [
    'error',
    {
      'groups': [
        'builtin',
        'external',
        'internal',
        'parent',
        'sibling',
        'index',
        'unknown',
        'object',
        'type',
      ],
      'alphabetize': {
        order: 'asc',
        caseInsensitive: true,
      },
      'named': {
        enabled: true,
        import: false,
        export: true,
        types: 'types-last',
      },
      'newlines-between': 'never',
      'warnOnUnassignedImports': true,
    },
  ],
  'import/prefer-default-export': 'off',
  'import/prefer-namespace-import': 'off',
  'import/unambiguous': 'off',
}

export {
  importRules,
}
