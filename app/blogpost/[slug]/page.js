import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import Blog from "./Blog";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from 'rehype-slug'
import { transformerCopyButton } from "@rehype-pretty/transformers";
export default async function Page({ params }) {
  const slug = await params.slug
  const filepath = path.join(process.cwd(), "content", `${slug}.md`);

  if (!fs.existsSync(filepath)) return notFound();

  const fileContent = fs.readFileSync(filepath, "utf-8");
  const { content, data } = matter(fileContent);

  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkRehype)
    .use(rehypeStringify)
    .use(rehypeSlug)
    .use(rehypePrettyCode, {
      theme: "github-dark",
      transformers: [
        transformerCopyButton({
          visibility: 'always',
          feedbackDuration: 3_000,
        }),
      ],
    })
    .process(content);

  const blog = {
    ...data,
    content: processedContent.toString(),
  };

  return <Blog blog={blog} />;
}
