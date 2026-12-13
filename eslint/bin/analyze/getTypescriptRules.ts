import plugin from '@typescript-eslint/eslint-plugin'

const getTypescriptRules = (): string[] => {
  return Object.entries(plugin.rules)
    .filter(([, rule]) => {
      return !rule.meta.deprecated
    })
    .map(([name]) => {
      return `typescript/${name}`
    })
    .sort()
}

export {
  getTypescriptRules,
}
