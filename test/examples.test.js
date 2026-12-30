import { notStrictEqual } from 'node:assert'
import { execFile } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { describe, it } from 'mocha'

const cwd = fileURLToPath(new URL('..', import.meta.url))
const localFetch = new URL('support/localFetch.js', import.meta.url).toString()

const examples = readdirSync(new URL('../examples/node/', import.meta.url), { recursive: true })
  .filter(file => file.endsWith('.js'))
  .sort()

describe('Node.js examples', () => {
  for (const example of examples) {
    it(`should run ${example}`, async () => {
      const args = ['--import', localFetch, `examples/node/${example}`]

      // rejects if the exit code is not 0
      const { stdout } = await promisify(execFile)(process.execPath, args, { cwd })

      notStrictEqual(stdout.trim(), '')
    }).timeout(20000)
  }
})
