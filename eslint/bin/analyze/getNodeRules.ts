import nodePlugin from 'eslint-plugin-n'

const getNodeRules = (): string[] => {
  return Object.entries(nodePlugin.rules ?? {})
    .filter(([, rule]) => {
      return !rule.meta?.deprecated
    })
    .map(([name]) => {
      return `node/${name}`
    })
    .sort()
}

export {
  getNodeRules,
}
