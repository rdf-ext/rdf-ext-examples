/**
 * Read and write Datasets with the I/O functions.
 */

import formatsPretty from '@rdfjs/formats/pretty.js'
import rdf from 'rdf-ext'

const run = document.getElementById('io-dataset-run')
const turtle = document.getElementById('io-dataset-turtle')

run.onclick = async event => {
  event.preventDefault()

  // clear the result of the previous request
  turtle.value = ''

  try {
    const url = 'https://housemd.rdf-ext.org/person/gregory-house'

    // read a Dataset from an HTTP URL, the content-type header defines which parser is used
    const gregoryHouse = await rdf.io.dataset.fromURL(url)
    console.log(`read ${gregoryHouse.size} triples from ${url}`)

    // clone the default environment to keep its serializers unchanged
    const rdfPretty = rdf.clone()

    // import pretty print serializers, by default, Turtle is written as plain N-Triples
    rdfPretty.formats.import(formatsPretty)

    // serialize a Dataset to plain text
    turtle.value = await rdfPretty.io.dataset.toText('text/turtle', gregoryHouse)
  } catch (err) {
    // handles HTTP, network, and parser errors
    turtle.value = err.message
  }
}
