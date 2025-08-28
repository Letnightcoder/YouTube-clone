# YouTube Clone Frontend

A production-quality YouTube clone built with React, Vite, TailwindCSS, and Redux Toolkit. Features responsive design, video playback, search functionality, user interactions, and full accessibility support.

## 🚀 Features

- **Homepage**: Responsive grid of video cards with trending/recommended tabs
- **Search**: Live search suggestions and results page
- **Video Player**: Custom video player with full controls and embedded playback
- **Comments**: Nested comment system with replies
- **User Authentication**: Mock sign-in with localStorage persistence
- **Channel Pages**: Channel information, videos, and subscription management
- **Interactive Features**: Like/dislike videos, subscribe to channels, watch history
- **Responsive Design**: Mobile-first design that works on all devices
- **Accessibility**: Full keyboard navigation and screen reader support
- **Performance**: Lazy loading, code splitting, and optimized bundle

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **State Management**: Redux Toolkit with Redux Persist
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Date Utilities**: date-fns
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd youtube-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to `http://localhost:5173`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Run ESLint

## 🎯 API Integration

### Mock Data (Default)
The application uses mock JSON data located in `/src/data/`:
- `videos.json` - Video metadata
- `comments.json` - Comments and replies
- `channels.json` - Channel information

### YouTube Data API (Optional)
To use the real YouTube Data API:

1. **Get API Key**
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Create a project and enable YouTube Data API v3
   - Generate an API key

2. **Configure Environment**
   Create a `.env` file in the root directory:
   ```env
   VITE_YT_KEY=your_youtube_api_key_here
   ```

3. **Restart Development Server**
   The app will automatically detect the API key and switch to real data.

**Note**: YouTube API has quota limits and CORS restrictions. Mock data is recommended for development.

## 🏗 Project Structure

```
src/
├── api/                 # API layer (mock data + YouTube API)
├── components/          # Reusable React components
│   ├── Header.tsx
│   ├── VideoCard.tsx
│   ├── VideoGrid.tsx
│   ├── VideoPlayer.tsx
│   ├── Comments.tsx
│   └── Sidebar.tsx
├── data/               # Mock JSON data
│   ├── videos.json
│   ├── comments.json
│   └── channels.json
├── pages/              # Route components
│   ├── Home.tsx
│   ├── VideoPage.tsx
│   ├── SearchPage.tsx
│   └── ChannelPage.tsx
├── store/              # Redux store setup
│   ├── index.ts
│   ├── userSlice.ts
│   └── videosSlice.ts
├── test/               # Test files
└── App.tsx             # Main app component
```

## 🧪 Testing

The project includes unit tests for core components:

```bash
# Run all tests
npm run test

# Run tests with coverage
npm run test -- --coverage

# Run tests in UI mode
npm run test:ui
```

**Test Coverage:**
- VideoCard component
- VideoPlayer component  
- Header component with search functionality

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

Key responsive features:
- Adaptive video grid (1-4 columns)
- Mobile-friendly navigation
- Touch-optimized controls
- Collapsible sidebar

## ♿ Accessibility

Full accessibility compliance including:
- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- Color contrast compliance

## 🚀 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   npm run build
   vercel --prod
   ```

### Other Platforms

The built files in `/dist` can be deployed to:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## 🔄 State Management

Uses Redux Toolkit with persistence:

- **User State**: Authentication, likes, subscriptions, watch history
- **Videos State**: Video data, search results, current video
- **Persistence**: User data saved to localStorage

## 🎨 Customization

### Theming
Modify `tailwind.config.js` to customize:
- Colors
- Typography
- Spacing
- Breakpoints

### Mock Data
Edit JSON files in `/src/data/` to customize:
- Video content
- Channel information
- Comments

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 🐛 Known Issues

- YouTube API CORS limitations in browser
- Video playback limited to provided sample videos
- Some features require authentication (mock only)

## 📈 Performance

- Code splitting by route
- Lazy loading for images
- Bundle size optimization
- Redux state persistence
- Responsive image loading

---

**Built with ❤️ using React + Vite + TailwindCSS**