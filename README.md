# Klika Backend Server (klika-backend)


#### Tech Stack
- [NodeJS](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)

#### How to setup
``` bash
# clone
$ git clone https://github.com/Klika-Tech-Team/klika-backend.git

# install dependencies
$ npm install
```

#### How to run
``` bash

# serve at localhost:3018
$ npm run start

# serve at localhost:3018 without logs
$ npm run start-only

# build for production with minification
$ npm run start:prod

# lint code
$ npm run lint
```

#### How to Contribute
- Branching model
    - Always base you branch from `master`
    - Then PR the branch back to the base branch
- Branch naming
    - Branch names should be named on what is supposed to be done in it
        - E.g. `dev-1234-add-login-functionality`
- Make sure all tests are passing
    - For all tests: `npm test`
    - It is a good idea to follow TDD.
    `npm run tdd` will watch your files and run tests to continuously report failing tests.
