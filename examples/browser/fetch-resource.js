/**
 * Fetch a resource with access to the response and parse it to a Dataset.
 */

import rdf from 'rdf-ext'

async function fetchResource () {
  // make a GET request to the Gregory House resource of the housemd dataset
  // the accept header is set to all formats RDF-Ext can parse, the server chooses one of them
  const res = await rdf.fetch('https://housemd.rdf-ext.org/person/gregory-house')

  // check if the response is ok, an error response usually doesn't contain RDF that could be parsed
  if (!res.ok) {
    throw new Error(`not able to load resource, status code: ${res.status}`)
  }

  // parse the content into a Dataset object, based on the content-type header
  const dataset = await res.dataset()

  return { dataset, res }
}

const run = document.getElementById('fetch-resource-run')
const status = document.getElementById('fetch-resource-status')
const contentType = document.getElementById('fetch-resource-content-type')
const ntriples = document.getElementById('fetch-resource-ntriples')

run.onclick = async event => {
  event.preventDefault()

  // clear the result of the previous request
  status.value = ''
  contentType.value = ''
  ntriples.innerHTML = ''

  try {
    const { dataset, res } = await fetchResource()

    status.value = res.status
    contentType.value = res.headers.get('content-type')
    ntriples.innerHTML = dataset.toCanonical()
  } catch (err) {
    // also handles network and parser errors
    status.value = err.message
  }
}
