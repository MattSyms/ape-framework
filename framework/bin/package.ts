/*
 * Usage: pnpm package <version>
 */
import fs from 'node:fs'

const [version] = process.argv.slice(2)

if (!version) {
  throw new Error('missing argument <version>')
}

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))

fs.writeFileSync('build/package.json', JSON.stringify({
  name: 'apeframework',
  version,
  publishConfig: {
    access: 'public',
  },
  license: 'MIT',
  author: 'Matthieu Symoens',
  description: 'Node.js App Framework',
  keywords: ['ape', 'framework', 'nodejs'],
  repository: {
    type: 'git',
    url: 'git+https://github.com/MattSyms/ape-framework.git',
    directory: 'framework',
  },
  type: pkg.type,
  engines: pkg.engines,
  dependencies: pkg.dependencies,
  peerDependencies: pkg.peerDependencies,
  exports: {
    './package.json': './package.json',
    './*': {
      types: './dist/*.d.ts',
      default: './dist/*.js',
    },
  },
}, null, 2))

fs.cpSync('src', 'build/src', { recursive: true })
fs.copyFileSync('../LICENSE', 'build/LICENSE')
fs.copyFileSync('README.md', 'build/README.md')
