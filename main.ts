import chalk from "npm:chalk";
export default {
  fetch(_request: Request): Response {
    return new Response("console.log('Hello, World 😂!')");
  },
};
