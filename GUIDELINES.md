# Architectural Guidelines & Concepts

This document explains the advanced Next.js patterns implemented in this project. Use this as a reference when extending the application or debugging routing behaviors.

---

## 1. Parallel Routes (Slots)

### What are they?
Parallel Routes allow you to simultaneously or conditionally render one or more pages within the same layout. They are defined using "Slots" (folders starting with `@`).

### Implementation
* **Location:** `src/app/(admin)/dashboard/@analytics` & `@feed`
* **Why we use them:** The Analytics data takes 3s to load, while the Feed takes 0.5s. By splitting them into slots, the user can interact with the Feed immediately without waiting for the Analytics to finish.
* **The Layout Pattern:**
    ```tsx
    // layout.tsx
    export default function Layout({ children, analytics, feed }) {
      return (
        <div>
          {children}
          <div className="grid">
            {analytics} {/* Loads independently */}
            {feed}      {/* Loads independently */}
          </div>
        </div>
      )
    }
    ```
* **Best Practice:** Always include a `default.tsx` file for every slot. This ensures Next.js has something to render for that slot if the user navigates to a sub-page that doesn't match the slot's structure (preventing 404s).

---

## 2. Intercepting Routes

### What are they?
Intercepting Routes allow you to load a route from another part of your application within the current layout. It "intercepts" the URL change.

### Implementation
* **Location:** `src/app/(admin)/dashboard/@modal/(..)art/[id]`
* **Syntax:** `(..)` works like `../` in file systems. It means "intercept this route one level above the current segment".
* **Behavior:**
    1.  **Soft Navigation (Click):** When clicking a link to `/art/1` from `/dashboard`, Next.js renders the content inside `@modal` instead of navigating away.
    2.  **Hard Navigation (Refresh/Direct Link):** The server sees a request for `/art/1`. It ignores the interceptor and serves the actual page at `src/app/art/[id]`.
* **Use Case:** Highly effective for "Detail Views" (images, products, tweets) where context preservation (keeping the feed visible behind the modal) is critical for UX.

---

## 3. Dynamic Segments & SSG

### What are they?
Dynamic Segments allow you to create routes from dynamic data (like IDs or slugs) using square brackets `[folderName]`.

### Implementation
* **Location:** `src/app/art/[id]/page.tsx`
* **The Strategy:** We use **Static Site Generation (SSG)** for these pages.
* **Code Detail:**
    ```tsx
    // page.tsx
    export const dynamic = 'force-static';
    
    export async function generateStaticParams() {
       // Tells Next.js to pre-build HTML for IDs 1, 2, 3, 4 at build time
       return [{ id: '1' }, { id: '2' }];
    }
    ```
* **Why?** If a user shares a link (`/art/1`), that page should load instantly. Pre-rendering it as static HTML is the most performant strategy for content that doesn't change every second.

---

## 4. Route Groups

### What are they?
Route Groups allow you to organize your route segments and project files into logical groups without affecting the URL path structure. They are defined by wrapping the folder name in parenthesis `(folderName)`.

### Implementation
* **Groups:** `(marketing)` and `(admin)`
* **Result:**
    * File: `src/app/(marketing)/page.tsx` -> URL: `/`
    * File: `src/app/(admin)/dashboard/page.tsx` -> URL: `/dashboard`
* **Benefit:** We can have totally different Root Layouts or metadata for "Marketing" pages vs. "Admin" pages, keeping the project clean and separating concerns.

---

## 5. Route Segment Config

### What is it?
Next.js allows you to export specific configuration constants from `page.tsx` or `layout.tsx` to control the behavior of that specific route segment.

### Implementation
* **Force Dynamic:** In `@analytics/page.tsx`:
    ```tsx
    export const dynamic = 'force-dynamic';
    ```
    This forces the Analytics component to run on the server for *every* request, ensuring data is always live.
* **Force Static:** In `art/[id]/page.tsx`:
    ```tsx
    export const dynamic = 'force-static';
    ```
    This ensures the detail page is cached and served from the CDN.

---

## Checklist for Extending This Project

If you add a new feature, follow these steps:

1.  **New Page?** decide if it belongs in `(marketing)` or `(admin)`.
2.  **New Data?** Define the interface in `lib/data.ts`.
3.  **New Slot?** Add the folder `@newSlot`, create `page.tsx`, `loading.tsx`, `default.tsx`, and update the `layout.tsx` props.
4.  **Styling?** Use Tailwind 4 utility classes. No new CSS files are needed.