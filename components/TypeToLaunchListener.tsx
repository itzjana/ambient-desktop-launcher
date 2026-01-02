'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { MagnifyingGlassIcon, RocketLaunchIcon, ClockIcon } from '@heroicons/react/24/outline';

export default function TypeToLaunchListener() {
    const {
        isLauncherActive,
        searchQuery,
        installedApps,
        recentApps,
        setLauncherActive,
        setSearchQuery,
        launchApp
    } = useAppStore();

    const [filteredApps, setFilteredApps] = useState(installedApps);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    // Global keyboard listener
    useEffect(() => {
        const handleGlobalKeyPress = (e: KeyboardEvent) => {
            // Ignore if typing in other inputs
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
                return;
            }

            // Ctrl+Space fallback hotkey
            if (e.ctrlKey && e.code === 'Space') {
                e.preventDefault();
                setLauncherActive(true);
                return;
            }

            // Activate on any alphanumeric key
            if (e.key.length === 1 && /[a-zA-Z0-9]/.test(e.key)) {
                setLauncherActive(true);
                setSearchQuery(e.key);
            }

            // Escape to close
            if (e.key === 'Escape') {
                setLauncherActive(false);
                setSearchQuery('');
                setSelectedIndex(0);
            }
        };

        window.addEventListener('keydown', handleGlobalKeyPress);
        return () => window.removeEventListener('keydown', handleGlobalKeyPress);
    }, [setLauncherActive, setSearchQuery]);

    // Focus input when launcher activates
    useEffect(() => {
        if (isLauncherActive && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isLauncherActive]);

    // Fuzzy search filter
    useEffect(() => {
        if (!searchQuery.trim()) {
            setFilteredApps(recentApps.length > 0 ? recentApps : installedApps.slice(0, 8));
            return;
        }

        const query = searchQuery.toLowerCase();
        const filtered = installedApps.filter((app) =>
            app.name.toLowerCase().includes(query) ||
            app.path.toLowerCase().includes(query)
        ).slice(0, 8);

        setFilteredApps(filtered);
        setSelectedIndex(0);
    }, [searchQuery, installedApps, recentApps]);

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex((prev) => (prev + 1) % filteredApps.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex((prev) => (prev - 1 + filteredApps.length) % filteredApps.length);
        } else if (e.key === 'Enter' && filteredApps[selectedIndex]) {
            e.preventDefault();
            handleLaunch(filteredApps[selectedIndex].id);
        } else if (e.key === 'Escape') {
            setLauncherActive(false);
            setSearchQuery('');
            setSelectedIndex(0);
        }
    };

    const handleLaunch = (appId: string) => {
        launchApp(appId);
        setLauncherActive(false);
        setSearchQuery('');
        setSelectedIndex(0);

        // In a real app, this would execute the application
        const app = installedApps.find(a => a.id === appId);
        if (app) {
            console.log(`Launching: ${app.name} at ${app.path}`);
            // TODO: Integrate with Electron/Tauri to actually launch the app
        }
    };

    return (
        <AnimatePresence>
            {isLauncherActive && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                        onClick={() => {
                            setLauncherActive(false);
                            setSearchQuery('');
                        }}
                    />

                    {/* Launcher Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="fixed top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl z-50"
                    >
                        <div className="glass-card p-6">
                            {/* Search Input */}
                            <div className="relative mb-4">
                                <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50" />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Type to search apps..."
                                    className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-primary transition-all text-lg"
                                />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs opacity-50">
                                    ESC to close
                                </div>
                            </div>

                            {/* Results */}
                            <div className="space-y-2 max-h-96 overflow-y-auto">
                                {filteredApps.length === 0 ? (
                                    <div className="text-center py-12 opacity-50">
                                        <RocketLaunchIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                        <p>No apps found</p>
                                        <p className="text-sm mt-1">Try a different search term</p>
                                    </div>
                                ) : (
                                    <AnimatePresence mode="popLayout">
                                        {filteredApps.map((app, index) => (
                                            <motion.button
                                                key={app.id}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 20 }}
                                                transition={{ delay: index * 0.03 }}
                                                onClick={() => handleLaunch(app.id)}
                                                className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all text-left ${index === selectedIndex
                                                        ? 'bg-primary/20 border-2 border-primary'
                                                        : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                                                    }`}
                                            >
                                                {/* App Icon */}
                                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                                                    {app.icon ? (
                                                        <img src={app.icon} alt={app.name} className="w-8 h-8" />
                                                    ) : (
                                                        <RocketLaunchIcon className="w-6 h-6 text-white" />
                                                    )}
                                                </div>

                                                {/* App Info */}
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-semibold truncate">{app.name}</h3>
                                                    <p className="text-sm opacity-60 truncate">{app.path}</p>
                                                </div>

                                                {/* Metadata */}
                                                <div className="flex items-center gap-3 text-xs opacity-50">
                                                    {app.lastUsed && (
                                                        <div className="flex items-center gap-1">
                                                            <ClockIcon className="w-4 h-4" />
                                                            <span>Recent</span>
                                                        </div>
                                                    )}
                                                    {index === selectedIndex && (
                                                        <kbd className="px-2 py-1 bg-white/10 rounded">Enter</kbd>
                                                    )}
                                                </div>
                                            </motion.button>
                                        ))}
                                    </AnimatePresence>
                                )}
                            </div>

                            {/* Hints */}
                            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs opacity-50">
                                <div className="flex gap-4">
                                    <span>↑↓ Navigate</span>
                                    <span>Enter Launch</span>
                                    <span>Esc Close</span>
                                </div>
                                <span>{filteredApps.length} results</span>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
