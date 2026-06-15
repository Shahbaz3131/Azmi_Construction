# Azmi Construction - Premium Civil Engineering & Construction Website

A luxurious, high-end, fully responsive full-stack website for **Azmi Construction**, led by founder **Er. Q. Z. Azmi** (Diploma in Civil Engineering with 25+ Years of Experience).

The website showcases 25+ years of quality construction experience across **Uttar Pradesh**, **Mumbai**, and **Akola (Maharashtra, India)**.

---

## 🛠️ Tech Stack & Key Features

*   **Frontend:** React (v19) with modern Vite bundler, luxury responsive Tailwind CSS classes, and premium scroll/reveal animations using Framer Motion.
*   **Backend:** Node.js, Express.js (supporting real dynamic endpoints).
*   **Database:** Durable JSON-based server-side persistent database (with automatic initial seeding for projects, services, testimonials, and leads). No complex database setup is required to run out of the box!
*   **Security:** Cryptographic-level session verification for Admin Dashboard actions.
*   **Admin Dashboard:** Fully functional secure portal to perform:
    *   Dynamic CRUD on **Projects Portfolio** (featuring robust browser-side image compression, multi-photo attachments, and drag-and-drop uploads).
    *   Dynamic CRM leads board tracker (logs client quotation proposals with status changes).
    *   Inline **Services Editor** (change icons, titles, and structural bullet specifications).
    *   **Testimonial Manager** (add or remove genuine ratings and reviews).
    *   **Company Profile Coordinator** (directly edit address coordinates, phone lines, qualifications, and mission statements without editing code).

---

## 🚀 How to Run the Project in VSCode (Step-by-Step)

Follow these simple instructions to set up and execute the project locally in your Visual Studio Code environment:

### Prerequisites
Before starting, ensure you have the following installed on your machine:
1.  **Node.js** (v18 or higher is highly recommended): [Download Node.js](https://nodejs.org/)
2.  **Visual Studio Code (VSCode)**: [Download VSCode](https://code.visualstudio.com/)

---

### Step 1: Open the Project in VS Code
1.  Open VS Code.
2.  Select **File &gt; Open Folder...** from the menu.
3.  Choose the directory containing this project files and click **Open**.

### Step 2: Configure Environment Variables
1.  In the project root, locate the file named `.env.example`.
2.  Duplicate or copy `.env.example` and rename the copy to `.env`:
    *   On Windows Command Prompt: `copy .env.example .env`
    *   On macOS / Linux Terminal: `cp .env.example .env`
3.  Open the newly created `.env` file and customize the configurations:
    *   `ADMIN_PASSWORD`: Change this to your preferred passcode for admin logins (Defaults to `admin123`).

### Step 3: Open an Integrated Terminal
1.  In VS Code, select **Terminal &gt; New Terminal** from the top menu (or press ``Ctrl + ` ``).

### Step 4: Install Dependencies
Download and unpack the required npm modules inside node_modules:
```bash
npm install
```

### Step 5: Start the Full-Stack Dev Server
Launch our unified Express + React dev server using the pre-configured TypeScript executor (`tsx`):
```bash
npm run dev
```

### Step 6: Explore the Website in your Browser
Once the server boots up, open your web browser and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)**

You will immediately see the premium Azmi Construction website loaded with pre-populated luxury metadata, structural specifications, photos, and fully interactive comparison sliders.

---

## 🔐 How to access the Secure Admin Dashboard
1.  Scroll up to the top navigation header first.
2.  Click the **ADMIN PANEL** button with the lock icon (or navigate directly to the admin area).
3.  Enter the secret passcode you declared in your `.env` file (if you didn't create a `.env` file, the fallback password is **`admin123`**).
4.  Once verified, you will enter the comprehensive **Corporate Master Console** containing stats, client leads managers, project CRUD forms, dynamic services portals, and company info settings!

---

## 🏭 Production Packing & Deployment Build

To test production environments or compile the project files bundle for hosting services:

### 1. Build Compilation
Compiles the React frontend static assets into `dist/` and bundles the entire Express backend TypeScript code into a single high-efficiency, self-contained CommonJS Node server file at `dist/server.cjs` using `esbuild`:
```bash
npm run build
```

### 2. Run the Production Build
Spawn the compiled standalone production server securely on port 3000:
```bash
npm run start
```
Go back, navigate to `http://localhost:3000`, and all actions remain persistent!

---

*Enjoy building dream infrastructures with Azmi Construction! For technical assistance, reach out directly at shahbazazmi414@gmail.com.*
