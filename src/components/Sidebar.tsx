import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, TrendingUp, Clock, ThumbsUp, PlaySquare, User } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { currentUser, subscribedChannels } = useSelector((state: RootState) => state.user);

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: TrendingUp, label: 'Trending', path: '/trending' },
    { icon: Clock, label: 'Watch Later', path: '/watch-later' },
    { icon: ThumbsUp, label: 'Liked Videos', path: '/liked' },
    { icon: PlaySquare, label: 'Your Videos', path: '/your-videos' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-16 overflow-y-auto">
      <nav className="p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-gray-100 text-red-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        {currentUser && subscribedChannels.length > 0 && (
          <div className="mt-8">
            <h3 className="px-3 py-2 text-sm font-medium text-gray-500 uppercase tracking-wider">
              Subscriptions
            </h3>
            <ul className="mt-2 space-y-1">
              {subscribedChannels.slice(0, 5).map((channelId) => (
                <li key={channelId}>
                  <Link
                    to={`/channel/${channelId}`}
                    className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <User size={20} />
                    <span>Channel {channelId.slice(-4)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {!currentUser && (
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-3">
              Sign in to access your subscriptions and personalized features.
            </p>
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Sign In
            </button>
          </div>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;