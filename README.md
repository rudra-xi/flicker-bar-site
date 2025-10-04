# 🍷 Flicker Bar Website

---

Welcome to the official website for **_Flicker Bar_**. This project is a modern and elegant web experience designed to showcase the bar's unique atmosphere, signature cocktails, and vibrant mocktails.

![Flicker Bar Homepage Preview](public/preview.jpeg)

**Live Demo:** [flicker-bar](https://flicker-bar-site.vercel.app/)

---

## 💕 About Flicker Bar

Flicker ignites your night with dazzling cocktails and vibrant mocktails in a cozy, stylish setting. It's a place where every sip tells a story, offering an unforgettable journey for your taste buds. With an inviting atmosphere and carefully crafted drinks, Flicker Bar stands out as the ultimate destination for memorable nights.

Our website reflects this uniqueness with a slick modern design, smooth animations, and an intuitive experience.

---

## ✨ Features

- **Modern Tech Stack:** Next.js 15 with Turbopack, TypeScript, and React 19
- **Elegant Styling:** Built with Tailwind CSS, featuring a custom color palette and utility classes
- **Engaging Animations:** Smooth, high-performance animations powered by GSAP (GreenSock Animation Platform) with React integration
- **Optimized Media:**
          - **Images:** Automatic optimization using `next/image`
          - **Videos:** Efficient streaming via `next-video` and Mux
          - **Fonts:** Self-hosted Google Fonts (`Arizonia` and `Jost`) with `next/font`
- **Clean Icons:** Crisp and consistent iconography from `lucide-react`
- **Component-Based:** A scalable architecture with reusable components
- **Fully Responsive:** Adapts beautifully to all screen sizes, from mobile to desktop
- **Code Quality:** Integrated with Biome for linting and formatting, ensuring a consistent and high-quality codebase

---

## 📂 Project Structure

The project is organized with a clear and scalable structure, primarily within the `src` directory.

```plaintext
flicker-bar-site/
├── public/
│   ├── images/          # Static images and assets
│   └── ...
├── src/
│   ├── app/
│   │   ├── (pages)/     # Page routes
│   │   │   ├── about/
│   │   │   ├── menu/
│   │   │   └── reservation/
│   │   ├── layout.tsx   # Root layout
│   │   ├── page.tsx     # Homepage
│   │   └── globals.css  # Global styles & custom utilities
│   ├── components/
│   │   ├── @about/      # Components for About page
│   │   ├── @home/       # Components for Home page
│   │   ├── @menu/       # Components for Menu page
│   │   ├── @reservation/# Components for Reservation page
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   └── ...          # Shared components
│   ├── constants/
│   │   └── index.tsx    # Site-wide constants (links, menu items)
│   └── lib/
│       └── gsap.ts      # GSAP configuration
├── .gitignore
├── next.config.ts
├── package.json
└── README.md
```

---

## 🚀 Getting Started

First, install the dependencies:

**Prerequisites:** Node.js 18 LTS or later is recommended.

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server with Turbopack for faster builds:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

The page will automatically reload when you make changes to the code. You can also view any build errors or lint warnings in the console.

### Available Scripts

- `npm run dev` - Starts the development server with Turbopack
- `npm run build` - Creates an optimized production build.
- `npm run start` - Starts the production server (after building).
- `npm run lint` - Runs Biome to check for code issues.
- `npm run format` - Formats code with Biome and Prettier.
- `npm run format:check` - Checks code formatting with Biome without making changes.

---

## 🎨 Customization

### Modifying Colors and Styling

The project uses Tailwind CSS v4 with custom utilities. To change the color scheme or styling:

1. Edit `src/app/globals.css` to update CSS variables and custom utilities
2. Modify Tailwind classes in component files
3. The color palette and design tokens are defined in the global CSS file

### Adding New Pages

To add a new page:

1. Create a new folder in `src/app/(pages)/`
2. Add a `page.tsx` file with your page component
3. Update the navigation in `src/components/Navbar.tsx`
4. Add any page-specific components in `src/components/@[pagename]/`

### Updating Content

- **Menu items:** Edit `src/constants/index.tsx`
- **Images:** Replace files in `public/images/` and update references
- **Text content:** Modify respective component files
- **Animations:** Adjust GSAP animations in component files and `src/lib/gsap.ts`

---

## 🌍 Environment Setup (Optional)

For production or external API usage:

1. Create a `.env.local` file in the root directory
2. Add environment variables (e.g. `API_KEY=value`)
3. Reference them in your code via `process.env.VARIABLE_NAME`

---

## 🦾 Building for Production

To create a production build and start the production server:

```bash
npm run build
npm run start
```

---

## 😵‍💫 Troubleshooting

### Common Issues

1. **Port already in use:**

```bash
npm run dev -- -p 3001
```

2. **Dependency issues:**

```bash
rm -rf node_modules package-lock.json
npm install
```

3. **Linting or Formatting Errors:** Run `npm run lint` or `npm run format` to fix issues automatically.

4. **Build failures:** Check console error messages; ensure all dependencies are installed and compatible versions are used.

5. **GSAP and Mux specific issues:** Ensure GSAP animations are triggered after component mount, and Mux streaming keys/configurations are correctly set in env variables.

---

## 🧑‍💻 Code Quality

This project uses Biome for linting and Prettier for formatting to ensure a clean codebase.

- Run `npm run lint` to check code style
- Run `npm run format` to format your code

---

## 🥰 Credits

Images, SVGs, and videos used in this project come from:

- [Pixabay](https://pixabay.com/)
- [Pexels](https://www.pexels.com/)
- [Freepik](https://www.freepik.com/)
- [DiceBear](https://www.dicebear.com/playground/) for the "Notionists" avatar style used in testimonials by [Zoish](https://heyzoish.gumroad.com/).

---

## 🗺️ Roadmap

This project is continuously evolving. Planned features include:

- **Bento Layout for Gallery:** A modern, visually appealing bento grid layout.
- **Revamped Testimonials:** More engaging and dynamic testimonial section.
- **Enhanced Reservation Page:** Improved style and user flow for seamless booking.

_Your feedback and suggestions are welcome!_

---

## 🤝 Contributing

Open to suggestions and feedback! To contribute:

- Fork the repository.
- Create a new branch (`git checkout -b feature/YourFeatureName`).
- Commit your changes (`git commit -m 'Add some feature'`).
- Push to the branch (`git push origin feature/YourFeatureName`).
- Open a pull request.

---

## Author

[![GitHub](https://img.shields.io/badge/GitHub_RudraXi-%23121011.svg?logo=github&logoColor=white)](https://github.com/rudra-xi)

## Contact

[![Instagram](https://img.shields.io/badge/Instagram_%40Rudra.Xii-%23E4405F.svg?logo=Instagram&logoColor=white)](https://www.instagram.com/rudra.xii/)
[![LinkedIn](https://custom-icon-badges.demolab.com/badge/LinkedIn_Goutam-0A66C2?logo=linkedin-white&logoColor=fff)](https://www.linkedin.com/in/goutam-rudraxi)

## License

This project is licensed under the MIT License. See the [![License: MIT](https://img.shields.io/badge/License-MIT-purple.svg)](/LICENSE) file for more information.
