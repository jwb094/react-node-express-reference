import { useEffect, useState } from "react";
import "./App.css";
import api from "./service/api";
import type { BlogPost } from "./types/BlogPost";
function App() {
  const [blogPost, setBlogPost] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController(); // Create an AbortController to allow cancellation of the fetch request.

    // Load posts while tracking the request's loading and error states.
    async function fetchData() {
      try {
        setLoading(true);
        setError("");
        const data = await api.fetchData({ signal: controller.signal });
        setBlogPost(data);
      } catch (error) {
        // Ignore cancellation errors and report other failures.
        if (error instanceof Error && error.name !== "AbortError") {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to load blog posts.",
          );
        }
      } finally {
        // Clear loading state only if the request was not cancelled.
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    // Start the request; effect cleanup aborts it if needed.
    fetchData();
    return () => {
      controller.abort(); // Abort the fetch request if the component unmounts or the id changes
    };
  }, []);

  return (
    <>
      <div className="min-h-screen w-full bg-gray-300 flex justify-center items-center flex-col gap-10">
        <h1 className="text-5xl font-bold text-gray-800">
          React , Express, NodeJS
        </h1>
        {loading ? (
          <p role="status">Loading blog posts...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : (
          <ul className="rounded-2xl shadow-lg p-5 bg-white space-y-4">
            {blogPost.map((blog) => (
              <li
                key={blog.id}
                className="rounded-2xl bg-sky-200 p-4 transition-transform hover:scale-105"
              >
                <h2 className="text-xl font-semibold">{blog.title}</h2>
                <p className="mt-2">{blog.content}</p>
                <p className="mt-3 text-sm">By {blog.author}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default App;
