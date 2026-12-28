const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();

// Schema
const schema = buildSchema(`
  type Query {
    hello: String
    add(a: Int, b: Int): Int
  }
`);

// Functions
const root = {
  hello: () => "Hello World!",

  add: ({ a, b }) => a + b
};
app.get("/", (req, res) => {
  res.send("GraphQL API is running");
});
// GraphQL API
app.use("/graphql", graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));

app.listen(4000, () => {
  console.log("Server running on port 4000");
});