# SecureX - AI-Powered Audio Fraud Detection Platform

<div align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React"/>
  <img src="https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind"/>
</div>

## 🔒 Overview

SecureX is a comprehensive cybersecurity application that leverages cutting-edge AI technology to detect audio fraud in real-time. Designed for enterprise customers, call centers, and organizations requiring robust audio authentication capabilities, SecureX identifies voice manipulation, deepfakes, and other sophisticated audio-based fraud attempts with enterprise-grade accuracy.

### 🎯 Key Features

- **🎙️ Real-time Audio Recording**: Browser-based recording with instant fraud analysis
- **📁 File Upload Analysis**: Support for MP3, WAV, M4A, OGG, and other audio formats
- **🤖 AI-Powered Detection**: Advanced algorithms for identifying voice manipulation and deepfakes
- **📊 Detailed Analytics**: Comprehensive fraud probability scores and confidence metrics
- **⚡ Real-time Processing**: WebSocket-powered live updates and progress tracking
- **🌙 Dark/Light Mode**: Professional cybersecurity-themed interface
- **📱 Responsive Design**: Optimized for desktop and mobile devices
- **🔐 Enterprise Security**: Session-based authentication with PostgreSQL storage

## 🏗️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development with strict typing
- **Vite** - Lightning-fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework with custom design system
- **Radix UI + shadcn/ui** - Accessible component primitives and pre-built components
- **TanStack Query** - Powerful data fetching and caching
- **Wouter** - Lightweight client-side routing
- **Framer Motion** - Smooth animations and transitions

### Backend
- **Node.js** - JavaScript runtime with Express.js framework
- **TypeScript** - Full-stack type safety
- **WebSocket (ws)** - Real-time bidirectional communication
- **Multer** - File upload handling and validation
- **Express Session** - Secure session management
- **Zod** - Runtime type validation and schema parsing

### Database & ORM
- **PostgreSQL** - Robust relational database
- **Drizzle ORM** - Type-safe database operations and migrations
- **Neon Serverless** - Serverless PostgreSQL provider
- **connect-pg-simple** - PostgreSQL session store

### Development Tools
- **ESBuild** - Fast JavaScript/TypeScript bundler
- **tsx** - TypeScript execution for Node.js
- **Drizzle Kit** - Database migration and introspection tools

## 📁 Project Structure

```
securex/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── ui/         # shadcn/ui components
│   │   │   ├── AudioRecorder.tsx
│   │   │   ├── AudioUpload.tsx
│   │   │   ├── Features.tsx
│   │   │   └── ...
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/           # Utilities and configurations
│   │   ├── pages/         # Page components
│   │   └── App.tsx        # Root application component
│   └── index.html         # HTML entry point
├── server/                # Backend Node.js application
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API route definitions
│   ├── storage.ts        # Data access layer
│   └── vite.ts           # Vite development server integration
├── shared/               # Shared TypeScript definitions
│   └── schema.ts         # Database schema and types
├── uploads/              # Temporary file storage
├── attached_assets/      # Static assets and demo files
└── design_guidelines.md  # UI/UX design system documentation
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** (v8.0.0 or higher) or **yarn** (v1.22.0 or higher)
- **PostgreSQL** (v13.0.0 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd securex
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Configure your `.env` file with:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/securex
   SESSION_SECRET=your-secure-session-secret
   NODE_ENV=development
   ```

4. **Set up the database**
   ```bash
   npm run db:push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5000`

For detailed setup instructions, see [LOCAL_SETUP.md](LOCAL_SETUP.md).

## 📡 API Endpoints

### Audio Analysis
- `POST /api/upload` - Upload audio file for fraud analysis
- `POST /api/analyze-recording` - Analyze recorded audio data

### WebSocket Events
- `connection` - Establish real-time connection
- `analysis_progress` - Real-time analysis progress updates
- `analysis_complete` - Final analysis results

### Health Check
- `HEAD /api` - Server health status

## 🎨 Design System

SecureX features a professional cybersecurity-inspired design system:

- **Primary Color**: `#eb1a4e` (Cybersecurity Red)
- **Background**: `#141414` (Dark Theme)
- **Card Background**: `#1f1611` (Warm Dark)
- **Text**: `#e8dcc6` (Warm Light)
- **Accent**: `#c4964d` (Gold Highlight)
- **Typography**: Poppins font family with systematic hierarchy

Refer to `design_guidelines.md` for complete design specifications.

## 🧪 Testing

The application includes comprehensive test coverage:

```bash
# Run type checking
npm run check

# Build for production (validates all types)
npm run build
```

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables (Production)
```env
NODE_ENV=production
DATABASE_URL=your-production-database-url
SESSION_SECRET=your-secure-production-secret
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript strict mode
- Use the established component patterns
- Maintain the design system consistency
- Add appropriate test IDs for UI elements
- Follow the existing file structure

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For technical support or questions:
- Create an issue in the GitHub repository
- Check the [LOCAL_SETUP.md](LOCAL_SETUP.md) for common troubleshooting steps

## 🔄 Version History

- **v1.0.0** - Initial release with core audio fraud detection features
  - Real-time audio recording and analysis
  - File upload support for multiple audio formats
  - Professional cybersecurity-themed UI
  - WebSocket real-time updates
  - PostgreSQL integration with session management

---
