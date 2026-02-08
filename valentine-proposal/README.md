# Valentine's Proposal Website 💕

A heartfelt, interactive single-page website for a romantic Valentine's Day proposal. Features an evasive "No" button and a beautiful reveal when "Yes" is selected.

## Features

- **Interactive Proposal**: The "No" button playfully evades clicks while the "Yes" button reveals your love story
- **Mobile-First Design**: Responsive and optimized for all devices
- **Romantic Animations**: Floating hearts, confetti effects, and smooth transitions
- **Bilingual Support**: English and Tagalog text for key sections
- **Photo Gallery**: Showcase your beautiful moments together
- **Story Timeline**: Share your journey with milestone moments
- **Calendar Integration**: "Save the Date" functionality with .ics file download
- **Accessibility**: High contrast support, keyboard navigation, and screen reader friendly
- **Custom Colors**: Deep rose, blush pink, warm white, and gold accent palette

## Setup Instructions

### 1. Add Your Photos
Replace the placeholder images in the `/images/` folder:
- `us-1.jpg` - Your first photo together
- `us-2.jpg` - First date photo
- `us-3.jpg` - A favorite moment
- `us-4.jpg` - Recent happy moment

### 2. Customize Your Content
Edit the placeholders in `index.html`:

```html
<!-- Replace these placeholders with your information -->
{{Your Name}} - Your name
{{Partner's Name}} - Your partner's name  
{{MM DD, YYYY}} - Your special date
{{Location}} - Your venue/location
```

### 3. Update Story Timeline
Modify the story sections in `index.html` to reflect your unique journey together.

### 4. Optional: Add Background Music
- Add a romantic instrumental file to the project
- Update the audio sources in `js/script.js`
- Music starts muted by default for accessibility

## File Structure

```
valentine-proposal/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styling and animations
├── js/
│   └── script.js       # Interactive functionality
├── images/
│   ├── us-1.jpg        # Your photos go here
│   ├── us-2.jpg
│   ├── us-3.jpg
│   └── us-4.jpg
└── README.md           # This file
```

## How to Run

1. **Local Development**: Open `index.html` directly in a web browser
2. **Web Server**: Upload all files to your web hosting service
3. **GitHub Pages**: Push to a GitHub repository and enable Pages

## Customization Options

### Colors
The color palette is defined in CSS custom properties in `styles.css`:
```css
:root {
  --rose: #E11D48;      /* Deep rose */
  --blush: #FCE7F3;     /* Blush pink */
  --warm-white: #FFF7FB; /* Warm white */
  --gold: #F59E0B;      /* Accent gold */
}
```

### Fonts
- Headlines: Playfair Display (serif)
- Body text: Inter (sans-serif)

### Interactive Features
- **Evasive "No" Button**: Moves randomly when hovered, focused, or clicked
- **Smooth Reveals**: Animated content appearance when "Yes" is clicked
- **Floating Hearts**: Continuous ambient animation
- **Confetti Effect**: Celebration when "Yes" is selected
- **Calendar Download**: Generates .ics file for the special date

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Graceful degradation for older browsers

## Accessibility Features

- Keyboard navigation support
- High contrast mode support
- Screen reader friendly with proper ARIA attributes
- Reduced motion support for users with vestibular disorders
- Focus indicators for all interactive elements

## Performance

- Mobile-first responsive design
- Lazy loading for images
- Optimized animations
- Minimal external dependencies

## License

This is a personal project template. Feel free to use and modify for your own romantic proposals! 💕

---

*Made with love for unforgettable moments* ✨