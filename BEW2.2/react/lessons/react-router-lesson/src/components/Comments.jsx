import { useParams } from "react-router";

export default function Comments() {
  const { id } = useParams();
  return (
    <div>
      <h2>Comments for Blog Post {id}</h2>
      <p>Comment 1 for Blog Post {id}</p>
      <p>Comment 2 for Blog Post {id}</p>
    </div>
  );
}
