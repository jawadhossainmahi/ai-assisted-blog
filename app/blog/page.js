import fs from "fs";
import path from "path";
import matter from "gray-matter";
import BlogList from "./BlogList"; // client component

export default function BlogPage() {
  const dirPath = path.join(process.cwd(), "content");
  const dirContent = fs.readdirSync(dirPath, "utf-8");

  const blogs = dirContent.map((item) => {
    const fileContent = fs.readFileSync(path.join(dirPath, item), "utf-8");
    const { data } = matter(fileContent);
    return { slug: item.replace(".md", ""), ...data };
  });

  return <BlogList blogs={blogs} />;
}
