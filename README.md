# 🌌 Ambient Desktop Wallpaper Launcher

A **minimal, futuristic, ambient desktop wallpaper application** that behaves like a living interface. It responds instantly to keyboard input, avoids mouse interaction, and remains calm and invisible until needed.

![Ambient Launcher](./docs/screenshot.png)

## ✨ Features

### 🎯 Daily Intent Checklist
- **Max 5 Tasks**: Focus on what truly matters
- **Daily Auto-Reset**: Start fresh every day
- **Completion Animations**: Satisfying visual feedback
- **Progress Tracking**: See your daily progress at a glance

### ⚡ Type-to-Launch Listener
- **Instant Activation**: Just start typing to search apps
- **Fuzzy Search**: Find apps quickly with smart matching
- **Keyboard-First**: No mouse required
- **Global Hotkey**: `Ctrl+Space` as fallback
- **Arrow Navigation**: Navigate results with ↑↓ keys
- **Enter to Launch**: Execute apps instantly

### 🔔 Ambient Notifications
- **Priority-Based Display**: High, medium, and low priority
- **Visual Glow Feedback**: Subtle animations for important alerts
- **Non-Intrusive**: Calm notification system
- **Auto-Dismiss**: Mark as read with one click

### 🎨 Themes & Wallpaper
- **Three Theme Modes**: Light, Dark, and Ambient
- **Animated Gradients**: Smooth, mesmerizing backgrounds
- **Particle System**: Interactive particle animations
- **Adaptive Behavior**: Changes based on time and focus state
- **Glassmorphism**: Modern, premium UI design

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ambient-desktop-launcher

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Building for Production

```bash
# Build the Next.js app
npm run build

# Start production server
npm start
```

## 🎮 Usage

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| **Any Key** | Activate launcher (when not typing elsewhere) |
| **Ctrl + Space** | Open launcher (fallback hotkey) |
| **Esc** | Close launcher |
| **↑ / ↓** | Navigate app results |
| **Enter** | Launch selected app |

### Adding Apps

Currently, the app includes demo applications. To add real system apps:

1. **For Electron Integration** (Future):
   - Scan Windows Registry for installed apps
   - Use `child_process` to execute applications

2. **For Tauri Integration** (Future):
   - Use Tauri's filesystem and command APIs
   - Implement system app scanning

## 🏗️ Architecture

### Tech Stack

- **Frontend**: Next.js 15 + TypeScript
- **Styling**: Tailwind CSS v4 + Custom CSS Variables
- **State Management**: Zustand with persistence
- **Animations**: Framer Motion
- **Icons**: Heroicons

### Project Structure

```
ambient-desktop-launcher/
├── app/
│   ├── globals.css          # Design system & theme
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main interface
├── components/
│   ├── WallpaperEngine.tsx   # Animated backgrounds
│   ├── DailyIntentChecklist.tsx
│   ├── TypeToLaunchListener.tsx
│   └── AmbientNotifications.tsx
├── lib/
│   └── store.ts              # Zustand state management
└── public/                   # Static assets
```

### State Management

The app uses Zustand for global state with localStorage persistence:

- **Theme & App State**: Light/Dark/Ambient modes
- **Checklist Items**: Daily tasks with completion tracking
- **Installed Apps**: Searchable app registry
- **Notifications**: Priority-based notification system
- **Wallpaper Settings**: Customizable background preferences

## 🎨 Design Philosophy

### Interaction Principles

1. **Keyboard-First**: Every action can be performed via keyboard
2. **Minimal Visual Noise**: Clean, uncluttered interface
3. **Context-Aware**: Adapts to user state (idle, focus, night)
4. **Instant Response**: No loading states, immediate feedback
5. **Calm by Default**: Ambient until interaction is needed

### Visual Design

- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Gradient Text**: Eye-catching headings
- **Smooth Animations**: Framer Motion for fluid transitions
- **Custom Color Palette**: Futuristic purple/blue theme
- **Responsive Typography**: Scales beautifully across devices

## 🔮 Future Enhancements

### Phase 2: Desktop Integration
- [ ] Electron or Tauri wrapper
- [ ] Global keyboard hook
- [ ] System app scanning
- [ ] Actual app launching
- [ ] System tray integration
- [ ] Auto-start on boot

### Phase 3: Intelligence Layer
- [ ] Context-aware rules
- [ ] Smart app suggestions
- [ ] Usage analytics
- [ ] Time-based wallpaper changes
- [ ] Focus mode automation

### Phase 4: Polish & Customization
- [ ] Settings UI
- [ ] Theme presets
- [ ] Custom wallpaper uploads
- [ ] Keyboard shortcut customization
- [ ] Export/import settings

## 🛠️ Development

### Running Tests
```bash
npm run test
```

### Linting
```bash
npm run lint
```

### Type Checking
```bash
npm run type-check
```

## 📝 Configuration

### Customizing Themes

Edit `app/globals.css` to modify the design system:

```css
:root {
  --primary: #6366f1;
  --secondary: #8b5cf6;
  --accent: #06b6d4;
  /* ... more variables */
}
```

### Adjusting Animations

Modify motion intensity in the store:

```typescript
const { setMotionIntensity } = useAppStore();
setMotionIntensity(0.5); // 0 = no motion, 1 = full motion
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Design inspiration from modern desktop environments
- Glassmorphism trend in UI/UX design
- Keyboard-first philosophy from tools like Raycast and Alfred

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ for calm, intent-driven productivity**
