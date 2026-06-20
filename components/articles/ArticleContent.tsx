import { MDXRemote } from "next-mdx-remote/rsc";

interface ArticleContentProps {
  content: string;
}

export default function ArticleContent({ content }: ArticleContentProps) {
  return (
    <div
      className="
        prose-dark
        [&>h1]:text-3xl [&>h1]:sm:text-4xl [&>h1]:font-bold [&>h1]:text-text-primary [&>h1]:mb-6 [&>h1]:mt-10
        [&>h2]:text-2xl [&>h2]:sm:text-3xl [&>h2]:font-bold [&>h2]:text-text-primary [&>h2]:mb-4 [&>h2]:mt-8
        [&>h3]:text-xl [&>h3]:sm:text-2xl [&>h3]:font-semibold [&>h3]:text-text-primary [&>h3]:mb-3 [&>h3]:mt-6
        [&>h4]:text-lg [&>h4]:font-semibold [&>h4]:text-text-primary [&>h4]:mb-2 [&>h4]:mt-4
        [&>p]:text-text-secondary [&>p]:leading-relaxed [&>p]:mb-5
        [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-5 [&>ul]:text-text-secondary [&>ul>li]:mb-2
        [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-5 [&>ol]:text-text-secondary [&>ol>li]:mb-2
        [&>blockquote]:border-l-4 [&>blockquote]:border-primary [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-text-muted [&>blockquote]:my-6
        [&>pre]:bg-surface [&>pre]:rounded-lg [&>pre]:p-4 [&>pre]:overflow-x-auto [&>pre]:my-6 [&>pre]:border [&>pre]:border-white/10
        [&>code]:bg-surface [&>code]:text-primary-light [&>code]:px-1.5 [&>code]:py-0.5 [&>code]:rounded [&>code]:text-sm [&>code]:font-mono
        [&>pre>code]:bg-transparent [&>pre>code]:p-0 [&>pre>code]:text-text-secondary
        [&>a]:text-primary-light [&>a]:underline [&>a]:underline-offset-2 [&>a:hover]:text-primary
        [&>hr]:border-white/10 [&>hr]:my-8
        [&>img]:rounded-lg [&>img]:my-6 [&>img]:w-full
        [&>table]:w-full [&>table]:my-6 [&>table]:border-collapse
        [&>table>thead>tr>th]:border [&>table>thead>tr>th]:border-white/10 [&>table>thead>tr>th]:p-3 [&>table>thead>tr>th]:bg-surface [&>table>thead>tr>th]:text-left [&>table>thead>tr>th]:text-text-primary
        [&>table>tbody>tr>td]:border [&>table>tbody>tr>td]:border-white/10 [&>table>tbody>tr>td]:p-3 [&>table>tbody>tr>td]:text-text-secondary
      "
    >
      <MDXRemote source={content} />
    </div>
  );
}
