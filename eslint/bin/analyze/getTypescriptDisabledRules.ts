import plugin from '@typescript-eslint/eslint-plugin'

const getTypescriptDisabledRules = (): string[] => {
  return Object.entries(plugin.rules)
    .filter(([, rule]) => {
      return !rule.meta.deprecated && Boolean(rule.meta.docs.extendsBaseRule)
    })
    .map(([name, rule]) => {
      const base = rule.meta.docs.extendsBaseRule
      return typeof base === 'string' ? base : name
    })
    .sort()
}

export {
  getTypescriptDisabledRules,
}
