import "./App.css";
import Header from "./Header.jsx";
import PostList from "./PostList.jsx";

const posts = [
  {
    title: "My first Blog Post",
    author: "John Doe",
    content: "This is my first Blog Post!",
    comments: ["Great post!", "Thanks for sharing.", "You are the best"],
  },
  {
    title: "My second Blog Post",
    author: "Jane Doe",
    content: "This is my second!!!! Blog Post!",
    comments: ["Excellent post!", "Keep it up!", "You are amazing"],
  },
];

export default function App() {
  return (
    <div className="App">
      <Header />
      <PostList posts={posts} />
    </div>
  );
}
