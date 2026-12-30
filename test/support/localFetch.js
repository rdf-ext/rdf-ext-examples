/**
 * Preload module that replaces the fetch function of RDF-Ext.
 * HTTP requests for resources of the housemd dataset are answered from the npm package, all other
 * HTTP requests fail. That way, the tests don't depend on external services.
 */

import { Readable } from 'node:stream'
import { triples as housemd } from 'housemd'
import rdf from 'rdf-ext'
import defaultFetch from 'rdf-ext/lib/fetch.js'

const dataset = rdf.dataset(housemd({ factory: rdf }))

async function localFetch (url, options) {
  // file URLs and relative paths don't need the network
  if (!/^https?:/.test(url)) {
    return defaultFetch(url, options)
  }

  const resource = dataset.match(rdf.namedNode(url.toString()))

  if (resource.size === 0) {
    throw new Error(`no local copy available for: ${url}`)
  }

  const content = resource.toString()
  const res = new Response(content, {
    headers: { 'content-type': 'application/n-triples' }
  })

  // the parsers require a Node.js stream, like the default fetch function returns it
  Object.defineProperty(res, 'body', { value: Readable.from([content]) })

  return res
}

rdf.fetch.config('fetch', localFetch)
