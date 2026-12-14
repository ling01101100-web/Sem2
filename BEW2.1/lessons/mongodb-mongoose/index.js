const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
  .connect("mongodb://localhost:27017/mongoose-blog")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const saveNewBlog = async () => {
  const article = new Blog({
    title: "Awesome Post!",
    slug: "awesome-post",
    published: true,
    content: "This is the best post ever",
    tags: ["featured", "announcement"],
  });
  await article.save();
};

const getAllBlogs = async () => {
  console.log(await Blog.findOne({}));
};

const getOneBlogById = async () => {
  console.log(await Blog.findById("6b1a1667233377d39ef2e54b"));
};

const updateBlogById = async () => {
  const article = await Blog.findById("6b1a1667233377d39ef2e54b");
  article.title = "The Most Awesomest Post Ever!!";
  article.save();
  console.log(article);
};

const deleteBlog = async () => {
  const article = await Blog.findByIdAndDelete("6b1a1667233377d39ef2e54b");
  console.log(article);
};

const deleteManyBlogs = async () => {
  const deletedBlogs = await Blog.deleteMany({ title: "Awesome Post!" });
  console.log(deletedBlogs);
};

const createErrorBlog = async () => {
  const errorBlog = new Blog({
    title: "ABC123",
    slug: "This-Is-A-New-Post",
    author: "Morgan Freeman",
  });
  await errorBlog.save();
  console.log(errorBlog);
};
