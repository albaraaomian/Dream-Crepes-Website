# Dream Crepes

Website for Dream Crepes, a dessert shop at 10405 Ford Rd Unit D, Dearborn, MI 48126. The site lists crêpes, waffles, mini pancakes, açaí bowls, cups, fruit cakes, cheesecakes, and mojitos, shows hours (every day, 4 PM to 2 AM), and links out to DoorDash for ordering.

## Run locally

```sh
npm install
npm run dev
```

## Tests

```sh
npm test
```

## Build

```sh
npm run build
```

## Deploy to Cloudflare Workers

Log in once:

```sh
npx wrangler login
```

Then build and deploy the prebuilt output:

```sh
npm run build
npx nitro deploy --prebuilt
```
