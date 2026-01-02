'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { CheckIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function DailyIntentChecklist() {
    const { checklistItems, addChecklistItem, toggleChecklistItem, removeChecklistItem } = useAppStore();
    const [newItemText, setNewItemText] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    const handleAddItem = () => {
        if (newItemText.trim() && checklistItems.length < 5) {
            addChecklistItem(newItemText.trim());
            setNewItemText('');
            setIsAdding(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleAddItem();
        } else if (e.key === 'Escape') {
            setIsAdding(false);
            setNewItemText('');
        }
    };

    const completedCount = checklistItems.filter((item) => item.completed).length;
    const progress = checklistItems.length > 0 ? (completedCount / checklistItems.length) * 100 : 0;

    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-card w-full max-w-md h-fit"
        >
            {/* Header */}
            <div className="mb-6">
                <h2 className="text-2xl font-semibold gradient-text mb-2">Daily Intent</h2>
                <p className="text-sm opacity-70">Focus on what truly matters today</p>

                {/* Progress Bar */}
                {checklistItems.length > 0 && (
                    <div className="mt-4">
                        <div className="flex justify-between text-xs mb-2 opacity-70">
                            <span>{completedCount} of {checklistItems.length} completed</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-primary to-secondary"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Checklist Items */}
            <div className="space-y-3 mb-4">
                <AnimatePresence mode="popLayout">
                    {checklistItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
                        >
                            {/* Checkbox */}
                            <button
                                onClick={() => toggleChecklistItem(item.id)}
                                className="flex-shrink-0 w-6 h-6 rounded-lg border-2 border-primary/50 flex items-center justify-center transition-all hover:border-primary hover:scale-110"
                                style={{
                                    background: item.completed ? 'var(--primary)' : 'transparent',
                                }}
                            >
                                {item.completed && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                                    >
                                        <CheckIcon className="w-4 h-4 text-white" />
                                    </motion.div>
                                )}
                            </button>

                            {/* Text */}
                            <span
                                className={`flex-1 transition-all ${item.completed ? 'line-through opacity-50' : ''
                                    }`}
                            >
                                {item.text}
                            </span>

                            {/* Delete Button */}
                            <button
                                onClick={() => removeChecklistItem(item.id)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-danger/20 rounded-lg"
                            >
                                <TrashIcon className="w-4 h-4 text-danger" />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Add New Item */}
            {checklistItems.length < 5 && (
                <div className="mt-4">
                    {isAdding ? (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <input
                                type="text"
                                value={newItemText}
                                onChange={(e) => setNewItemText(e.target.value)}
                                onKeyDown={handleKeyPress}
                                onBlur={() => {
                                    if (!newItemText.trim()) setIsAdding(false);
                                }}
                                placeholder="What's your intent?"
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-primary transition-all"
                                autoFocus
                                maxLength={60}
                            />
                            <div className="flex gap-2 mt-2">
                                <button
                                    onClick={handleAddItem}
                                    className="flex-1 px-4 py-2 bg-primary hover:bg-primary-dark rounded-lg transition-all text-sm font-medium"
                                >
                                    Add
                                </button>
                                <button
                                    onClick={() => {
                                        setIsAdding(false);
                                        setNewItemText('');
                                    }}
                                    className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all text-sm"
                                >
                                    Cancel
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <button
                            onClick={() => setIsAdding(true)}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-white/20 hover:border-primary/50 rounded-xl transition-all group"
                        >
                            <PlusIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <span className="text-sm opacity-70 group-hover:opacity-100">
                                Add Intent ({checklistItems.length}/5)
                            </span>
                        </button>
                    )}
                </div>
            )}

            {/* Completion Message */}
            <AnimatePresence>
                {completedCount === checklistItems.length && checklistItems.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="mt-4 p-4 bg-success/20 border border-success/30 rounded-xl text-center"
                    >
                        <p className="text-success font-medium">🎉 All intents completed!</p>
                        <p className="text-xs opacity-70 mt-1">Great work today</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
