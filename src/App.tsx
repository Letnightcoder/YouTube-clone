import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const VideoPage = lazy(() => import('./pages/VideoPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const ChannelPage = lazy(() => import('./pages/ChannelPage'));

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-600"></div>
  </div>
);

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingSpinner />} persistor={persistor}>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Header />
            <div className="flex">
              <div className="hidden lg:block">
                <Sidebar />
              </div>
              <main className="flex-1">
                <Suspense fallback={<LoadingSpinner />}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/video/:id" element={<VideoPage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/channel/:id" element={<ChannelPage />} />
                    <Route path="/trending" element={<Home />} />
                    <Route path="/watch-later" element={<Home />} />
                    <Route path="/liked" element={<Home />} />
                    <Route path="/your-videos" element={<Home />} />
                  </Routes>
                </Suspense>
              </main>
            </div>
          </div>
        </Router>
      </PersistGate>
    </Provider>
  );
}

export default App;