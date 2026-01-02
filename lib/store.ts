import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Types
export type ThemeMode = 'light' | 'dark' | 'ambient';
export type AppState = 'idle' | 'focus' | 'night';

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export interface LauncherApp {
  id: string;
  name: string;
  path: string;
  icon?: string;
  lastUsed?: Date;
  useCount: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
  timestamp: Date;
  read: boolean;
}

export interface WallpaperSettings {
  type: 'static' | 'gradient' | 'particles';
  imageUrl?: string;
  gradientColors?: string[];
  particleIntensity?: number;
  adaptiveBehavior: boolean;
}

interface AppStore {
  // Theme
  theme: ThemeMode;
  appState: AppState;
  setTheme: (theme: ThemeMode) => void;
  setAppState: (state: AppState) => void;
  
  // Checklist
  checklistItems: ChecklistItem[];
  addChecklistItem: (text: string) => void;
  toggleChecklistItem: (id: string) => void;
  removeChecklistItem: (id: string) => void;
  resetChecklist: () => void;
  
  // Launcher
  isLauncherActive: boolean;
  searchQuery: string;
  installedApps: LauncherApp[];
  recentApps: LauncherApp[];
  setLauncherActive: (active: boolean) => void;
  setSearchQuery: (query: string) => void;
  addInstalledApp: (app: Omit<LauncherApp, 'id' | 'useCount'>) => void;
  launchApp: (appId: string) => void;
  
  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  
  // Wallpaper
  wallpaperSettings: WallpaperSettings;
  updateWallpaperSettings: (settings: Partial<WallpaperSettings>) => void;
  
  // Preferences
  blurStrength: number;
  motionIntensity: number;
  autoStartEnabled: boolean;
  setBlurStrength: (strength: number) => void;
  setMotionIntensity: (intensity: number) => void;
  setAutoStart: (enabled: boolean) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial Theme State
      theme: 'dark',
      appState: 'idle',
      setTheme: (theme) => set({ theme }),
      setAppState: (appState) => set({ appState }),
      
      // Initial Checklist State
      checklistItems: [],
      addChecklistItem: (text) => {
        const items = get().checklistItems;
        if (items.length >= 5) return; // Max 5 items
        
        set({
          checklistItems: [
            ...items,
            {
              id: crypto.randomUUID(),
              text,
              completed: false,
              createdAt: new Date(),
            },
          ],
        });
      },
      toggleChecklistItem: (id) =>
        set({
          checklistItems: get().checklistItems.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item
          ),
        }),
      removeChecklistItem: (id) =>
        set({
          checklistItems: get().checklistItems.filter((item) => item.id !== id),
        }),
      resetChecklist: () => set({ checklistItems: [] }),
      
      // Initial Launcher State
      isLauncherActive: false,
      searchQuery: '',
      installedApps: [],
      recentApps: [],
      setLauncherActive: (active) => set({ isLauncherActive: active }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      addInstalledApp: (app) => {
        const apps = get().installedApps;
        const newApp: LauncherApp = {
          ...app,
          id: crypto.randomUUID(),
          useCount: 0,
        };
        set({ installedApps: [...apps, newApp] });
      },
      launchApp: (appId) => {
        const apps = get().installedApps;
        const updatedApps = apps.map((app) =>
          app.id === appId
            ? { ...app, useCount: app.useCount + 1, lastUsed: new Date() }
            : app
        );
        
        // Update recent apps
        const launchedApp = updatedApps.find((app) => app.id === appId);
        if (launchedApp) {
          const recentApps = [
            launchedApp,
            ...get().recentApps.filter((app) => app.id !== appId),
          ].slice(0, 10); // Keep only 10 recent apps
          
          set({ installedApps: updatedApps, recentApps });
        }
      },
      
      // Initial Notifications State
      notifications: [],
      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: crypto.randomUUID(),
          timestamp: new Date(),
          read: false,
        };
        set({
          notifications: [newNotification, ...get().notifications],
        });
      },
      markNotificationRead: (id) =>
        set({
          notifications: get().notifications.map((notif) =>
            notif.id === id ? { ...notif, read: true } : notif
          ),
        }),
      clearNotifications: () => set({ notifications: [] }),
      
      // Initial Wallpaper State
      wallpaperSettings: {
        type: 'gradient',
        gradientColors: ['#667eea', '#764ba2'],
        adaptiveBehavior: true,
      },
      updateWallpaperSettings: (settings) =>
        set({
          wallpaperSettings: { ...get().wallpaperSettings, ...settings },
        }),
      
      // Initial Preferences
      blurStrength: 12,
      motionIntensity: 1,
      autoStartEnabled: false,
      setBlurStrength: (strength) => set({ blurStrength: strength }),
      setMotionIntensity: (intensity) => set({ motionIntensity: intensity }),
      setAutoStart: (enabled) => set({ autoStartEnabled: enabled }),
    }),
    {
      name: 'ambient-launcher-storage',
    }
  )
);
