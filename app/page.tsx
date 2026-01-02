'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import WallpaperEngine from '@/components/WallpaperEngine';
import DailyIntentChecklist from '@/components/DailyIntentChecklist';
import TypeToLaunchListener from '@/components/TypeToLaunchListener';
import AmbientNotifications from '@/components/AmbientNotifications';

export default function Home() {
  const { addInstalledApp, addNotification } = useAppStore();

  // Initialize demo data
  useEffect(() => {
    // Add some demo apps (in a real app, this would scan the system)
    const demoApps = [
      { name: 'Visual Studio Code', path: 'C:\\Program Files\\Microsoft VS Code\\Code.exe' },
      { name: 'Google Chrome', path: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' },
      { name: 'Spotify', path: 'C:\\Users\\User\\AppData\\Roaming\\Spotify\\Spotify.exe' },
      { name: 'Discord', path: 'C:\\Users\\User\\AppData\\Local\\Discord\\app-1.0.9015\\Discord.exe' },
      { name: 'Notion', path: 'C:\\Users\\User\\AppData\\Local\\Programs\\Notion\\Notion.exe' },
      { name: 'Figma', path: 'C:\\Users\\User\\AppData\\Local\\Figma\\Figma.exe' },
      { name: 'Slack', path: 'C:\\Users\\User\\AppData\\Local\\slack\\slack.exe' },
      { name: 'Terminal', path: 'C:\\Windows\\System32\\cmd.exe' },
    ];

    demoApps.forEach((app) => addInstalledApp(app));

    // Add a welcome notification
    addNotification({
      title: 'Welcome to Ambient Launcher',
      message: 'Press any key to start launching apps. Press Ctrl+Space anytime.',
      priority: 'low',
    });
  }, [addInstalledApp, addNotification]);

  return (
    <>
      {/* Animated Background */}
      <WallpaperEngine />

      {/* Type-to-Launch Overlay */}
      <TypeToLaunchListener />

      {/* Main Desktop Interface */}
      <div className="relative min-h-screen w-full overflow-hidden">
        {/* Top Bar - Minimal */}
        <header className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold gradient-text">Ambient</h1>
              <p className="text-xs opacity-50">Desktop Launcher</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric'
                })}
              </p>
              <p className="text-xs opacity-50">
                {new Date().toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="absolute inset-0 flex items-center justify-center p-8 pt-24">
          <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left Card - Daily Intent Checklist */}
            <div className="flex justify-center lg:justify-start">
              <DailyIntentChecklist />
            </div>

            {/* Center Card - Launch Hint */}
            <div className="flex justify-center">
              <div className="glass-card w-full max-w-md text-center p-12">
                <div className="mb-6">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <svg
                      className="w-10 h-10 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-semibold gradient-text mb-2">
                    Type to Launch
                  </h2>
                  <p className="text-sm opacity-70 mb-6">
                    Start typing to instantly search and launch any application
                  </p>
                </div>

                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <kbd className="px-3 py-1.5 bg-white/10 rounded text-xs font-mono">
                      Type
                    </kbd>
                    <span className="text-sm opacity-70">Start searching apps</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <kbd className="px-3 py-1.5 bg-white/10 rounded text-xs font-mono">
                      Ctrl + Space
                    </kbd>
                    <span className="text-sm opacity-70">Open launcher</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <kbd className="px-3 py-1.5 bg-white/10 rounded text-xs font-mono">
                      Esc
                    </kbd>
                    <span className="text-sm opacity-70">Close launcher</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card - Ambient Notifications */}
            <div className="flex justify-center lg:justify-end">
              <AmbientNotifications />
            </div>
          </div>
        </div>

        {/* Bottom Hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
          <p className="text-sm opacity-30 animate-pulse">
            Press any key to begin
          </p>
        </div>
      </div>
    </>
  );
}

