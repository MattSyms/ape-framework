import { rules } from 'eslint-plugin-import-x'

const getImportRules = (): string[] => {
  return Object.entries(rules)
    .filter(([, rule]) => {
      return !rule.meta.deprecated
    })
    .map(([name]) => {
      return `import/${name}`
    })
    .sort()
}

export {
  getImportRules,
}
