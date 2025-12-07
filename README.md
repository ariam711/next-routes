# Next.js 16 Advanced Routing Demo: Art Gallery Admin

A professional reference implementation demonstrating the advanced routing capabilities of the Next.js 16 App Router.
This project simulates a real-world dashboard scenario ("The Art Gallery") to showcase how complex routing patterns work together to improve User Experience (UX) and Developer Experience (DX).

## 🚀 Tech Stack

* **Framework:** Next.js 16 (App Router)
* **Language:** TypeScript 5
* **Styling:** Tailwind CSS v4
* **Linter/Formatter:** Biome
* **Package Manager:** pnpm
 
## ⚡ Quick Start

1.  **Install dependencies:**
    ```bash
    pnpm install
    ```

2.  **Run the development server:**
    ```bash
    pnpm dev
    ```

3.  **Open the application:**
    Visit [http://localhost:3000](http://localhost:3000) to see the Landing Page.
    Visit [http://localhost:3000/dashboard](http://localhost:3000/dashboard) to access the Admin Dashboard.

## 📂 Project Structure

The project follows a Domain-Driven Design approach using App Router features:

```text
src/
├── app/
│   ├── (marketing)/      # Public Route Group (Landing Page)
│   ├── (admin)/          # Protected Route Group (Dashboard)
│   │   └── dashboard/
│   │       ├── @analytics/   # Parallel Route (Slow data visualization)
│   │       ├── @feed/        # Parallel Route (Fast list view)
│   │       ├── @modal/       # Parallel Route (Interceptor container)
│   │       │   └── (..)art/  # Intercepting Route Logic
│   │       └── layout.tsx    # Layout controlling the parallel slots
│   └── art/[id]/         # Dynamic Segment (Canonical Detail Page)
└── lib/data.ts           # Mock Data Service (Simulating network latency)