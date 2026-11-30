import Comment from "./Comment.jsx";

export default function Post({ key, title, author, content, comments }) {
  return (
    <div key={key}>
      <h2>{title}</h2>
      <p>By {author}</p>
      <p>{content}</p>
      <ul>
        {comments.map((comment, index) => (
          <Comment key={index} text={comment} />
        ))}
      </ul>
    </div>
  );
}
