import { Link, Outlet, useNavigate, useParams } from "react-router";

export default function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <div>
      <h1>Blog Post ID: {id}</h1>
      <p>This is the content for blog post ID: {id}</p>
      <Link to={`/blog/${id}/comments`}>View Comments</Link>
      <Outlet />
      <button
        onClick={() => {
          navigate("/blog");
        }}
      >
        Back to Blog
      </button>
    </div>
  );
}
