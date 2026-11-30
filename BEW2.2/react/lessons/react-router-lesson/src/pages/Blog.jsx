import { Link } from "react-router";

export default function Blog({ posts }) {
  return (
    <div>
      <h1>Blog Page</h1>
      {posts.map((post) => (
        <p key={post.id}>
          <Link to={`/blog/${post.id}`}>{post.title}</Link>
        </p>
      ))}
    </div>
  );
}
