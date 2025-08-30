# CalScan AI - Intelligent Food Nutrition Analysis

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.3-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4.svg)](https://tailwindcss.com/)

An intelligent food nutrition analysis application that uses AI to analyze food photos and provide detailed nutritional information including calories, macronutrients, and food identification.

## 🚀 Features

- **AI-Powered Analysis**: Advanced AI technology identifies food items and calculates nutritional content
- **Instant Results**: Get real-time nutrition analysis with 90%+ accuracy
- **Comprehensive Breakdown**: Detailed macro and micronutrient information
- **User-Friendly Interface**: Clean, responsive design with smooth animations
- **Multiple Food Support**: Analyze meals with multiple food items
- **Visual Progress Indicators**: Interactive charts and progress bars
- **Mobile Responsive**: Optimized for both desktop and mobile devices

## 🛠️ Technology Stack

### Frontend

- **React 18.3.1** - Modern UI library
- **TypeScript 5.8.3** - Type-safe development
- **Vite 7.1.3** - Fast build tool and dev server
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **React Router DOM 6.30.1** - Client-side routing

### UI Components

- **Radix UI** - Accessible, unstyled component primitives
- **Shadcn/ui** - Beautiful, accessible components
- **Lucide React** - Consistent icon library
- **Recharts** - Composable charting library

### State Management

- **React Query (TanStack)** - Server state management
- **React Hook Form** - Form handling and validation
- **Zod** - Schema validation

### Development Tools

- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/jakariyaa/CalScan-AI.git
cd CalScan-AI
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
VITE_API_URL=https://nodejs-backend-proxy.jakariya.eu.org/
```

### 4. Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`

### 5. Production Build

```bash
npm run build
# or
yarn build
```

## 🎯 Usage

### Basic Usage

1. **Open the Application**: Navigate to `http://localhost:5173`
2. **Upload Image**: Click the upload area or drag & drop a food image
3. **Get Analysis**: Wait for AI to analyze your meal (typically 2-5 seconds)
4. **View Results**: See detailed nutrition breakdown including:
   - Total calories
   - Macronutrient distribution (protein, carbs, fats)
   - Individual food items with quantities
   - Percentage breakdown of macros

### Supported Image Formats

- JPEG/JPG
- PNG
- WebP
- Maximum file size: 10MB

### Example Analysis Result

```json
{
  "status": "success",
  "food": [
    {
      "name": "Grilled Chicken Breast",
      "quantity": "150g",
      "calories": 248,
      "protein": 46.5,
      "carbs": 0,
      "fat": 5.4
    },
    {
      "name": "Brown Rice",
      "quantity": "100g cooked",
      "calories": 111,
      "protein": 2.6,
      "carbs": 23,
      "fat": 0.9
    }
  ],
  "total": {
    "calories": 359,
    "protein": 49.1,
    "carbs": 23,
    "fat": 6.3
  }
}
```

## 🏗️ Project Structure

```
CalScan-AI/
├── src/
│   ├── components/
│   │   ├── CalScanLanding.tsx      # Main landing page component
│   │   ├── NutritionResults.tsx    # Nutrition display component
│   │   ├── ImageUpload.tsx         # Image upload component
│   │   └── ui/                     # Reusable UI components
│   ├── pages/
│   │   ├── Index.tsx               # Home page
│   │   └── NotFound.tsx            # 404 page
│   ├── hooks/                      # Custom React hooks
│   ├── lib/                        # Utility functions
│   ├── styles/                     # Global styles
│   └── App.tsx                     # Root application component
├── public/                         # Static assets
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── vite.config.ts                  # Vite configuration
└── README.md                       # This file
```

## 🎨 Customization

### Theme Customization

The application uses Tailwind CSS with a custom color palette:

- **Primary**: Blue tones for main actions
- **Sky**: Light blue for carbohydrates
- **Accent**: Orange tones for fats
- **Muted**: Gray tones for secondary elements

### Adding New Features

1. **New Components**: Add to `src/components/`
2. **New Pages**: Add to `src/pages/`
3. **New Routes**: Update `src/App.tsx`
4. **New API Endpoints**: Update environment variables

## 🧪 Testing

### Running Tests

```bash
npm run test
# or
yarn test
```

### Linting

```bash
npm run lint
# or
yarn lint
```

## 🚀 Deployment

### Vercel Deployment

1. Push code to GitHub
2. Import project on Vercel
3. Deploy with default settings

### Netlify Deployment

1. Build the project: `npm run build`
2. Deploy the `dist` folder

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- Follow TypeScript best practices
- Use meaningful component names
- Add comments for complex logic
- Ensure responsive design
- Test on multiple devices

### Code Style

- Use ESLint configuration
- Follow Prettier formatting
- Use conventional commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Radix UI** for accessible components
- **Shadcn/ui** for beautiful UI patterns
- **Lucide** for consistent icons
- **Tailwind CSS** for utility-first styling
- **Vite** for fast development experience

## 📞 Support

For support, please:

1. Check the [Issues](https://github.com/jakariyaa/CalScan-AI/issues) page
2. Create a new issue with detailed description
3. Include screenshots and reproduction steps

## 🔗 Links

- **Live Demo**: [https://calscan.jakariya.eu.org/](https://calscan.jakariya.eu.org/)
- **Changelog**: [CHANGELOG.md](CHANGELOG.md)

---

Made with ❤️ by the Jakariya Abbas
