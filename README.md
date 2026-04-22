# Interactive 3D Earth Visualization 🌍✨

A high-performance, interactive 3D Earth visualization built with React and Three.js. Features realistic daytime rendering, a glowing night-mode with post-processing bloom for city lights, dynamic clouds, and a sleek minimalist UI. Click anywhere on the globe to calculate real-time Latitude & Longitude coordinates.

## 📸 Previews

### Daytime View
![Daytime View](./assets/day_view.png)

### Nighttime View with Blooming City Lights
![Nighttime View](./assets/night_view.png)

## 🌟 Key Features
*   **Realistic 3D Rendering:** Uses high-resolution diffuse, normal, and specular maps to render realistic terrain relief, ocean reflectiveness, and atmospheric clouds.
*   **Dynamic Day/Night Cycle:** Instantly toggle between bright daylight rendering and a custom dark-mode view featuring glowing, high-contrast city lights utilizing post-processing Bloom effects.
*   **Interactive Controls:** Fully draggable and zoomable via mouse or touch inputs, leveraging smooth damping for cinematic navigation.
*   **Coordinate Targeting:** Click anywhere on the globe to calculate and display the exact Latitude and Longitude coordinates of a specific region in real-time.
*   **Advanced Visual Effects:** Features an animated starfield background, independently spinning transparent cloud layers, and bloom passes.
*   **Polished UI:** A minimalist, sleek glass-morphic control panel built with Tailwind CSS.

## 🛠️ Tech Stack
*   **React 19 & TypeScript:** For structured, strictly typed component architecture and state management.
*   **Three.js:** Core WebGL rendering engine.
*   **React Three Fiber (`@react-three/fiber`):** Declarative, React-driven 3D scene construction.
*   **React Three Drei / Postprocessing:** Helpers for camera controls, starry backgrounds, and the city-lights bloom effect.
*   **Tailwind CSS (v4):** For the overlay UI and responsive design.
*   **Vite:** Lightning-fast frontend build tooling.

## 🚀 Getting Started

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <your-repo-link>
   cd <your-repo-folder>
   ```

2. **Install dependencies:**
   Make sure you have Node.js installed, then run:
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Explore the globe!**
   Open your browser and navigate to the localhost URL provided in your terminal (usually `http://localhost:3000` or `http://localhost:5173`).
