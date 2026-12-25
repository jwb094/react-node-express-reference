import type { BlogPost } from "../types/BlogPost";
const API_BASE_URL = "http://localhost:8080/";

/**
 * A TypeScript class declaration creates both a runtime constructor and an
 * instance type. Its methods are available on `Api` instances; the default
 * export below creates and shares one instance with the frontend.
 */
class Api {
  async fetchData(
    { signal }:{signal?:AbortSignal} = {}
  ): Promise<BlogPost[]> {
    // Pass the AbortController signal so callers can cancel this request.
    const response = await fetch(API_BASE_URL, { signal });

    // Check the HTTP response before reading its body.
    if (!response.ok) {
      throw new Error(`Failed to load blog posts (${response.status}).`);
    }

    // Parse the response body as JSON.
    const data:{blogPosts: BlogPost[]} = await response.json();

    // Confirm the payload includes a blogPosts array.
    if (!Array.isArray(data.blogPosts)) {
      throw new Error(`Invalid Data Type`);
    }

     return data.blogPosts;
     
  }
}

export default new Api();
