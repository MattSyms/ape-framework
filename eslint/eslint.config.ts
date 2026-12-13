import { javascript } from './src/configs/javascript.js'
import { typescript } from './src/configs/typescript.js'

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
