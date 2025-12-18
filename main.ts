export default {
  fetch(_request: Request): Response {
    return new Response("console.log('Hello world 👋!')");
  },
};
