/**
 * Traverse a graph with Grapoi to find the nationalities of all people.
 */

import { triples as housemd } from 'housemd'
import rdf from 'rdf-ext'

const dataset = rdf.dataset(housemd({ factory: rdf }))

const ns = {
  house: rdf.namespace('https://housemd.rdf-ext.org/person/'),
  schema: rdf.namespace('http://schema.org/'),
  rdf: rdf.namespace('http://www.w3.org/1999/02/22-rdf-syntax-ns#')
}

// create a Grapoi object that points to House
const house = rdf.grapoi({ dataset, term: ns.house('gregory-house') })

// traverse s->o over schema:givenName and get the value of the literal
console.log(`house givenName: ${house.out(ns.schema.givenName).value}`)

/*
  .out() follows quads from subject to object, .in() from object to subject:
  - start at the Person class
  - traverse o->s over rdf:type
  - traverse s->o over schema:nationality
  - reduce to unique pointers, because multiple people have the same nationality
  - traverse s->o over schema:name
*/
const nationalities = rdf.grapoi({ dataset, term: ns.schema.Person })
  .in(ns.rdf.type)
  .out(ns.schema.nationality)
  .distinct()
  .out(ns.schema.name)

console.log('nationalities of known people:')

for (const value of nationalities.values) {
  console.log(`\t${value}`)
}
