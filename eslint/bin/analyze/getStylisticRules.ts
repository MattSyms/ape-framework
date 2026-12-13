import plugin from '@stylistic/eslint-plugin'

const getStylisticRules = (): string[] => {
  return Object.entries(plugin.rules)
    .filter(([, rule]) => {
      return !rule.meta?.deprecated
    })
    .map(([name]) => {
      return `stylistic/${name}`
    })
    .sort()
}

export {
  getStylisticRules,
}
