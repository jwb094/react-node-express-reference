import type { BlogPost } from "../types/BlogPost";

const createdDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "2-digit",
  timeZone: "UTC",
});

interface BlogPostCardProps {
  blog: BlogPost;
}

function BlogPostCard({ blog }: BlogPostCardProps) {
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
