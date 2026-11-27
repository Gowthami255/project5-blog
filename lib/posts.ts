export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "nextjs-routing",
    title: "Next.js Routing",
    summary: "Understand how routing works in Next.js applications.",
    body: [
      "Next.js makes it easy to create pages and navigate between them.",
      "The App Router uses folders and files to define the routes of an application.",
      "Dynamic routes allow us to display different content using a URL parameter."
    ]
  },
  {
    slug: "post-server-components",
    title: "Server Components",
    summary: "Learn about React Server Components and their benefits.",
    body: [
      "React Server Components allow components to render on the server.",
      "They help reduce unnecessary JavaScript sent to the browser.",
      "Server Components are useful for displaying content and reading data."
    ]
  },
  {
    slug: "api-basics",
    title: "API Basics",
    summary: "Explore APIs and how web applications communicate.",
    body: [
      "API stands for Application Programming Interface.",
      "An API allows different software applications to communicate with each other.",
      "Web applications commonly use APIs to exchange data between clients and servers."
    ]
  }
];