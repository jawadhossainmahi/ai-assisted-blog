---
title: Understanding React Server Components2
excerpt: A deep dive into the new React Server Components and how they change the way we build apps.
author: Jane Doe
date: 2024-06-01
image: /images/blog/photo-1.avif
slug: understanding-react-server-components2
---

## Introduction

React Server Components (RSC) are a groundbreaking addition to the React ecosystem, introduced to help developers build faster and more efficient web applications. In this blog post, we'll explore what Server Components are, how they differ from traditional React components, and how you can start using them in your projects.

---

## What are React Server Components?

React Server Components allow you to render components on the server, sending only the necessary HTML and data to the client. This means you can keep heavy computations, data fetching, and sensitive logic on the server, reducing the amount of JavaScript sent to the browser.

## Key Benefits

- **Reduced Bundle Size:** Only the code needed for interactivity is sent to the client.
- **Improved Performance:** Server-side rendering can be faster and more secure.
- **Seamless Data Fetching:** Fetch data directly in server components without exposing API keys or sensitive logic.

---

## How Do Server Components Work?

Server Components are rendered on the server and streamed to the client. They can be mixed with traditional Client Components, allowing you to choose the best rendering strategy for each part of your app.

## Example: Server vs Client Component

Below is a simple example of a Server Component and a Client Component in a Next.js app.

## Server Component (`app/components/ServerTime.server.js`)

```jsx showLineNumbers {3}
// app/components/ServerTime.server.js
export default function ServerTime() {
  const now = new Date().toLocaleString();
  return (
    <div>
      <strong>Server Time:</strong> {now}
    </div>
  );
}
```

## Client Component (`app/components/Counter.client.js`)

```jsx
// app/components/Counter.client.js
'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <strong>Counter:</strong> {count}
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

## Using Both in a Page

```jsx
// app/page.js
import ServerTime from './components/ServerTime.server';
import Counter from './components/Counter.client';

export default function HomePage() {
  return (
    <main>
      <h1>Welcome to React Server Components Demo</h1>
      <ServerTime />
      <Counter />
    </main>
  );
}
```

---

## When Should You Use Server Components?

Server Components are ideal for:

- Data fetching from databases or APIs
- Rendering content that doesn't require interactivity
- Keeping sensitive logic on the server

However, for interactive UI elements (like buttons, forms, or animations), you should use Client Components.

---

## Setting Up React Server Components in Next.js

Next.js 13+ supports React Server Components out of the box with the `/app` directory. To get started:

1. **Create a new Next.js app:**

   ```bash
   npx create-next-app@latest my-app
   cd my-app
   ```

2. **Use the `/app` directory structure:**

   - Place your server components with the `.server.js` extension.
   - Place your client components with the `.client.js` extension and add `'use client';` at the top.

3. **Run your app:**

   ```bash
   npm run dev
   ```

---

## Advanced Example: Fetching Data in a Server Component

Here's how you can fetch data from an API in a Server Component:

```jsx
// app/components/Posts.server.js
async function fetchPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
}

export default async function Posts() {
  const posts = await fetchPosts();

  return (
    <section>
      <h2>Latest Posts</h2>
      <ul>
        {posts.slice(0, 5).map(post => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
```

---

## Conclusion

React Server Components are a powerful tool for building modern web applications. By leveraging server-side rendering for non-interactive parts of your UI, you can improve performance, security, and user experience. Start experimenting with Server Components in your Next.js projects today!

---

## Further Reading

- [React Server Components RFC](https://github.com/reactjs/rfcs/pull/188)
- [Next.js Documentation](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [React Official Blog](https://react.dev/blog)

---

*Happy coding!*


Let me know if you need more sections or deeper technical details!
