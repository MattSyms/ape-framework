import globals from 'globals'
import type { Globals } from './Globals.js'
import type { Linter } from 'eslint'

const getGlobals = (g?: Globals): Linter.Globals => {
  return g === 'browser' ? globals.browser : globals.node
}

export {
  getGlobals,
}
