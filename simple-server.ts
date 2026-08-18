import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { gql } from 'graphql-tag';
import { randomUUID } from 'node:crypto';

/*
    *Under fatching

    *Rota HTTP que retorna dados de menos

    *Over fetching

    *Rota HTTP que retorna dados de mais
*/


/*
    *Schema first approach
    *Code first
 */

const typeDefs = gql`
    type User{
      id: String!
      name: String!
    
    }

    

    type Query{
         users: [User!]!
    }
    type Mutation{
        createUser(name:String): User!
    }

`

interface User {
    id: string
    name: string
}

const users: string[] = [];

const server = new ApolloServer({
   typeDefs,
   resolvers:{
     Query: {
        users: () => {
            return users
        }
     },

     Mutation:{
        createUser: (_, args) => {

            const user = {
            id: randomUUID(),
            name: args.name,
            }
            users.push(user);

            return user
        }
     }
   }
});

async function startServer() {
  const { url } = await startStandaloneServer(server, {
    listen: {
      port: 4000,
    },
  });

  console.log(`🚀 HTTP server running on ${url}`);
}

startServer();