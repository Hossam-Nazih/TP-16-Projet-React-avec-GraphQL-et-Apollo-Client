import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';

// '/graphql' est redirige vers http://localhost:8082 par le "proxy" de package.json
const httpLink = createHttpLink({
  uri: '/graphql',
  credentials: 'include',
});

export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: { fetchPolicy: 'network-only' },
    query: { fetchPolicy: 'network-only' },
  },
});
