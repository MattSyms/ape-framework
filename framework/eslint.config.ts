import { javascript } from '../eslint/src/configs/javascript.js'
import { typescript } from '../eslint/src/configs/typescript.js'

const config = [
  {
    ignores: [
      'build',
    ],
  },
  {
    files: ['**/*.js'],
    ...javascript(),
  },
  {
    files: ['**/*.ts'],
    ...typescript(),
  },
]

export {
  config as default,
}
