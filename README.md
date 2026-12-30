# rdf-ext-examples

RDF-Ext examples for Node.js and browser environments.
The [tutorial](https://rdf-ext.org/tutorial/) on the [RDF-Ext homepage](https://rdf-ext.org/) is based on this code.
Please have a look if you want more details.

## Examples

Most examples use the [housemd](https://github.com/rdf-ext/housemd) dataset, which describes characters and places of the TV show House MD.

### Node.js

| Example | Topic | Description |
|---|---|---|
| [rdfjs-basics.js](examples/node/rdfjs-basics.js) | Data model | Create terms, quads, and a dataset, and print them |
| [rdfjs-namespace.js](examples/node/rdfjs-namespace.js) | Data model | Create named nodes with namespace builders |
| [housemd-dataset.js](examples/node/housemd-dataset.js) | Dataset | Load the housemd dataset and print it as canonical N-Quads |
| [io-dataset.js](examples/node/io-dataset.js) | I/O | Read datasets from files and a URL, and write pretty printed Turtle |
| [grapoi-create.js](examples/node/grapoi-create.js) | Grapoi | Create the triples of `rdfjs-basics.js` with Grapoi |
| [grapoi-traverse.js](examples/node/grapoi-traverse.js) | Grapoi | Traverse a graph to find the nationalities of all people |
| [grapoi-path.js](examples/node/grapoi-path.js) | Grapoi | Traverse to an address, trim the path, and get the quads of the address |

### Browser

All browser examples are on a [single page](examples/browser/index.html).

| Example | Topic | Description |
|---|---|---|
| [io-dataset.js](examples/browser/io-dataset.js) | I/O | Read a dataset from a URL and show it as pretty printed Turtle |
| [fetch-resource.js](examples/browser/fetch-resource.js) | Fetch | Fetch a resource and show the status, content type, and triples |

## Usage

The examples require [Node.js](https://nodejs.org/) 22.12 or later.
Clone the repository and install the dependencies:

```bash
git clone https://github.com/rdf-ext/rdf-ext-examples.git
cd rdf-ext-examples
npm ci
```

Each Node.js example is a single file that can be run directly:

```bash
node examples/node/rdfjs-basics.js
```

The browser examples are served by [Vite](https://vite.dev/).
Start the development server and open the URL it prints:

```bash
npm run dev
```

If you use [Visual Studio Code](https://code.visualstudio.com/), you can also start all examples with the preconfigured launch configurations.

### Codespaces

If you don't want to install anything, you can [open the repository in GitHub Codespaces](https://codespaces.new/rdf-ext/rdf-ext-examples).
It uses the dev container of this repository, which includes Node.js and installs the dependencies automatically.
The commands and launch configurations are the same as for the local setup.

## Development

Run the linter and all Node.js examples:

```bash
npm test
```

The tests use a local copy of the housemd dataset, so they don't need network access.

Build the browser examples into the `dist` folder:

```bash
npm run build
```
