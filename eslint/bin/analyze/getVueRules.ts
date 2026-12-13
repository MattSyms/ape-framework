import plugin from 'eslint-plugin-vue'

const getVueRules = (): string[] => {
  return Object.entries(plugin.rules)
    .filter(([, rule]) => {
      return !rule.meta.deprecated
    })
    .map(([name]) => {
      return `vue/${name}`
    })
    .sort()
}

export {
  getVueRules,
}
