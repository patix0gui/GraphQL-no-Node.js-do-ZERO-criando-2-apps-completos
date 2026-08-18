import "reflect-metadata";

import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { buildSchema } from "type-graphql";
import path from "node:path";

import { AppointmentsResolvers } from "./resolvers/appointments-resolvers";

async function bootstrap() {
  const schema = await buildSchema({
    resolvers: [
      AppointmentsResolvers,
    ],
    emitSchemaFile: path.resolve(__dirname, "schema.gql"),
  });

  const server = new ApolloServer({
    schema,
  });

  const { url } = await startStandaloneServer(server, {
    listen: {
      port: 4000,
    },
  });

  console.log(`🚀 HTTP server running on ${url}`);
}

bootstrap();