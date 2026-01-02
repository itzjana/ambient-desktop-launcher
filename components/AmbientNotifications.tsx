'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import {
    BellIcon,
    ExclamationCircleIcon,
    InformationCircleIcon,
    CheckCircleIcon,
    XMarkIcon
} from '@heroicons/react/24/outline';

export default function AmbientNotifications() {
    const { notifications, markNotificationRead, clearNotifications } = useAppStore();

    const unreadNotifications = notifications.filter((n) => !n.read);
    const visibleNotifications = unreadNotifications.slice(0, 3); // Show max 3

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high':
                return 'from-danger/20 to-danger/5 border-danger/30';
            case 'medium':
                return 'from-warning/20 to-warning/5 border-warning/30';
            default:
                return 'from-primary/20 to-primary/5 border-primary/30';
        }
    };

    const getPriorityIcon = (priority: string) => {
        switch (priority) {
            case 'high':
                return <ExclamationCircleIcon className="w-5 h-5 text-danger" />;
            case 'medium':
                return <InformationCircleIcon className="w-5 h-5 text-warning" />;
            default:
                return <CheckCircleIcon className="w-5 h-5 text-primary" />;
        }
    };

    const formatTime = (date: Date) => {
        const now = new Date();
        const diff = now.getTime() - new Date(date).getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) return `${days}d ago`;
        if (hours > 0) return `${hours}h ago`;
        if (minutes > 0) return `${minutes}m ago`;
        return 'Just now';
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-card w-full max-w-sm h-fit"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <BellIcon className="w-6 h-6" />
                        {unreadNotifications.length > 0 && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full flex items-center justify-center"
                            >
                                <span className="text-[10px] font-bold text-white">
                                    {unreadNotifications.length}
                                </span>
                            </motion.div>
                        )}
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold">Notifications</h2>
                        <p className="text-xs opacity-60">Stay informed, stay calm</p>
                    </div>
                </div>

                {notifications.length > 0 && (
                    <button
                        onClick={clearNotifications}
                        className="text-xs opacity-50 hover:opacity-100 transition-opacity"
                    >
                        Clear all
                    </button>
                )}
            </div>

            {/* Notifications List */}
            <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                    {visibleNotifications.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center py-12 opacity-50"
                        >
                            <BellIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
                            <p>All caught up</p>
                            <p className="text-sm mt-1">No new notifications</p>
                        </motion.div>
                    ) : (
                        visibleNotifications.map((notification, index) => (
                            <motion.div
                                key={notification.id}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                transition={{ delay: index * 0.05 }}
                                className={`relative p-4 rounded-xl border bg-gradient-to-br ${getPriorityColor(
                                    notification.priority
                                )} group`}
                            >
                                {/* Glow effect for high priority */}
                                {notification.priority === 'high' && (
                                    <motion.div
                                        className="absolute inset-0 rounded-xl opacity-50"
                                        animate={{
                                            boxShadow: [
                                                '0 0 10px rgba(239, 68, 68, 0.3)',
                                                '0 0 20px rgba(239, 68, 68, 0.5)',
                                                '0 0 10px rgba(239, 68, 68, 0.3)',
                                            ],
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                )}

                                <div className="relative flex gap-3">
                                    {/* Icon */}
                                    <div className="flex-shrink-0 mt-0.5">
                                        {getPriorityIcon(notification.priority)}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-sm mb-1">{notification.title}</h3>
                                        <p className="text-sm opacity-80 line-clamp-2">{notification.message}</p>
                                        <p className="text-xs opacity-50 mt-2">{formatTime(notification.timestamp)}</p>
                                    </div>

                                    {/* Dismiss Button */}
                                    <button
                                        onClick={() => markNotificationRead(notification.id)}
                                        className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/10 rounded-lg"
                                    >
                                        <XMarkIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>

            {/* More notifications indicator */}
            {unreadNotifications.length > 3 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 text-center text-sm opacity-50"
                >
                    +{unreadNotifications.length - 3} more notifications
                </motion.div>
            )}
        </motion.div>
    );
}
