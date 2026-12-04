# End-to-end tests

This directory contains scripts that set up end-to-end tests of the action against a locally running [Verdaccio][] registry. The `e2e` job in `.github/workflows/ci-cd.yaml` runs them, then runs the action against the fixture package.

[Verdaccio]: https://verdaccio.org/

## Usage

### Launch a Verdaccio registry

We use Docker to run a default instance of the Verdaccio server.

```shell
docker run -it --rm --name verdaccio -p 4873:4873 verdaccio/verdaccio
```

### Setup

Login to the local registry and create a fixture package.

```shell
export TOKEN=$(./e2e/00-login.sh)
export PACKAGE=$(./e2e/01-setup-package.sh ./e2e/fixture/cool\ package 0.0.1)
```
