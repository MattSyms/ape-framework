/* eslint-disable typescript/no-deprecated */
import { builtinRules } from 'eslint/use-at-your-own-risk'

const getBaseRules = (): string[] => {
  return [...builtinRules.keys()]
    .filter((rule) => {
      return !builtinRules.get(rule)?.meta?.deprecated
    })
    .sort()
}

export {
  getBaseRules,
}
