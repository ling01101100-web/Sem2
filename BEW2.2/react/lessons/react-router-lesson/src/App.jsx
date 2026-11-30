import { BrowserRouter, Routes, Route } from "react-router";
import Navigation from "./components/Navigation";
import Comments from "./components/Comments";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";

const dummyData = [
  { id: 1, title: "First Post" },
  { id: 2, title: "Second Post" },
  { id: 3, title: "Third Post" },
];

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog posts={dummyData} />} />
        <Route path="/blog/:id" element={<BlogPost />}>
          <Route path="Comments" element={<Comments />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
