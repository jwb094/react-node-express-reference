import type { BlogPost } from "../types/BlogPost";

// Formats ISO dates as DD-Mth-YY without local timezone shifts.
const createdDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "2-digit",
  timeZone: "UTC",
});

// Defines the blog data required to render a card.
type BlogPostCardProps = {
  blog: BlogPost;
}

// Renders a single blog post with its content and metadata.
function BlogPostCard({ blog }: BlogPostCardProps) {
  // Convert the post's ISO date to the card's display format.
  const formattedDate = createdDateFormatter
    .format(new Date(`${blog.createdDate}T00:00:00Z`))
    .replaceAll(" ", "-");

  return (
    <li className="rounded-2xl bg-sky-200 p-4 transition-transform hover:scale-105">
      <h2 className="text-xl font-semibold">{blog.title}</h2>
      <p className="mt-2">{blog.content}</p>
      <p className="mt-3 text-sm">By {blog.author}</p>
      <p className="mt-1 text-sm">Category: {blog.category}</p>
      <p className="mt-1 text-sm">
        <time dateTime={blog.createdDate}>{formattedDate}</time>
      </p>
    </li>
  );
}

export default BlogPostCard;
