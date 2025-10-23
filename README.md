# AI Assistive Technology Specialist (AI-ATS)

An intelligent web application that helps teachers, parents, and assistive technology specialists identify and recommend suitable assistive technology tools for students with diverse learning needs.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-ats
```

2. Install dependencies:
```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

3. Set up environment variables:
```bash
# Copy environment template
cp backend/.env.example backend/.env

# Add your OpenAI API key
echo "OPENAI_API_KEY=your_api_key_here" >> backend/.env
```

4. Start development servers:
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

5. Open your browser to `http://localhost:5173`

## 📁 Project Structure

```
ai-ats/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript type definitions
│   │   ├── utils/           # Utility functions
│   │   └── styles/          # Global styles
│   ├── public/              # Static assets
│   └── package.json
├── backend/                  # Node.js/Express backend
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── services/        # Business logic services
│   │   ├── middleware/      # Express middleware
│   │   ├── types/           # TypeScript type definitions
│   │   ├── utils/           # Utility functions
│   │   └── data/            # Knowledge base JSON files
│   ├── tests/               # Backend tests
│   └── package.json
├── shared/                   # Shared types and utilities
│   ├── types/               # Common TypeScript interfaces
│   └── utils/               # Shared utility functions
├── docs/                     # Documentation
│   ├── Software_Requirements_Specification.md
│   ├── Project_Implementation_Plan.md
│   └── API_Documentation.md
└── scripts/                  # Build and deployment scripts
    ├── build.sh
    └── deploy.sh
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **React Query** - Data fetching
- **React Hook Form** - Form handling

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **Zod** - Data validation
- **OpenAI API** - AI recommendations

### Development Tools
- **Vite** - Build tool
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **Jest** - Testing framework

## 🎯 Features

### Quick Mode
- Simple text input for student challenges
- Fast AI-powered recommendations
- Categorized by tech level (low/mid/high)

### Expert Mode (SETT Framework)
- Structured input using SETT framework
- Detailed analysis and recommendations
- Implementation planning

### Knowledge Base
- Comprehensive database of AT tools
- Categorized by functional areas
- Regular updates and verification

### Report Generation
- PDF export functionality
- Professional formatting
- Implementation timelines

## 🔧 Development

### Available Scripts

#### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run test         # Run tests
```

#### Backend
```bash
npm run dev          # Start development server
npm run build        # Build TypeScript
npm run start        # Start production server
npm run test         # Run tests
npm run lint         # Run ESLint
```

### Code Style
- ESLint configuration for consistent code style
- Prettier for automatic formatting
- Husky pre-commit hooks for quality checks

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm run test         # Run unit tests
npm run test:coverage # Run with coverage
npm run test:e2e     # Run end-to-end tests
```

### Backend Testing
```bash
cd backend
npm run test         # Run unit tests
npm run test:integration # Run integration tests
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
# Build and deploy to Vercel
npm run build
vercel --prod
```

### Backend (Railway/Render)
```bash
# Deploy to Railway
railway login
railway link
railway up
```

## 📚 Documentation

- [Software Requirements Specification](docs/Software_Requirements_Specification.md)
- [Project Implementation Plan](docs/Project_Implementation_Plan.md)
- [API Documentation](docs/API_Documentation.md)
- [Contributing Guidelines](docs/CONTRIBUTING.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

## 🙏 Acknowledgments

- OpenAI for providing the AI API
- The assistive technology community for insights
- Educational professionals who provided feedback

---

**Disclaimer**: This tool provides informational guidance only and should not replace professional assessment or medical advice.
