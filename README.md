# OnlyCams

Interactive Live Streaming Platform - A Vue.js application for live streamers to let viewers control RC cars during streams.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern Tech Stack**: Built with Vue 3, TypeScript, and TailwindCSS
- **Interactive Components**:
  - Sticky navigation header with mobile menu
  - Hero section with video player
  - Multiple feature sections with emoji icons
  - Application form with comprehensive validation
  - Smooth scroll navigation

## Tech Stack

- **Vue 3**: Progressive JavaScript framework
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **TailwindCSS**: Utility-first CSS framework

## Project Structure

```
/src
  /components
    - Header.vue              # Navigation header
    - HeroSection.vue         # Main hero with video player
    - HowItWorks.vue          # Feature cards section
    - HowCreatorsStart.vue    # 3-step process section
    - WhyControlMe.vue        # Benefits section
    - AboutUs.vue             # Company information
    - ApplyForm.vue           # Creator application form
  - App.vue                   # Main app component
  - main.ts                   # App entry point
  - style.css                 # Global styles with Tailwind
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm installed

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Form Validation

The application form includes comprehensive validation:

- **Channel Name**: Required field
- **Follower Count**: Must be a positive number
- **Streaming Platforms**: At least one platform must be selected
- **Email**: Valid email format required
- **Message**: Required field

## Features Implemented

### 1. Navigation
- Fixed header with logo and navigation links
- Responsive mobile menu
- Smooth scroll to sections

### 2. Hero Section
- Video player with controls
- Custom play button overlay
- Video time display
- Call-to-action button

### 3. Feature Sections
- "How it works" with 3 feature cards
- "How Creators Start" with 3-step process
- "Why OnlyCams?" with 3 benefits
- All sections use emoji icons for visual appeal

### 4. Application Form
- Platform selection (TikTok, Instagram, YouTube, Twitch, OnlyFans, Other)
- Dynamic channel name input based on selected platform
- Follower count input
- Multi-select for streaming platforms
- Email and message fields
- Real-time validation
- Success message on submission

### 5. Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface on mobile

## Customization

### Colors

The primary color is defined in `tailwind.config.js`:

```javascript
colors: {
  primary: '#0D7DFF',
  'primary-hover': '#0B6FE5',
}
```

### Video

Replace the video source in `src/components/HeroSection.vue`:

```vue
<source src="YOUR_VIDEO_URL" type="video/mp4">
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a demonstration project created for educational purposes.
