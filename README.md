# Wedding Website

A beautiful, elegant wedding website with RSVP functionality that collects responses via email addresses.

## Features

- ✨ Beautiful, elegant design with wedding-themed styling
- 💌 RSVP form with email validation
- 📧 Email-based RSVP tracking
- 💾 Local storage for RSVP data (no backend required)
- 📱 Fully responsive design for mobile and desktop
- 🎨 Smooth animations and transitions
- 📋 Guest count tracking
- ✉️ Optional message field for guests

## Running on Localhost

### Method 1: Using npm (Recommended)

1. Run the development server:
   ```bash
   npm run dev
   ```
   or
   ```bash
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000`

### Method 2: Using Python (if you have Python installed)

```bash
# Python 3
python3 -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

Then open `http://localhost:3000` in your browser.

### Method 3: Direct File Opening

Simply open `index.html` directly in your web browser (though some features may work better with a local server).

## Customization

### Update Wedding Details

Edit `index.html` to customize:
- **Couple Names**: Change "Sarah & John" in the hero section
- **Wedding Date**: Update the date and time
- **Location**: Modify the venue name and address
- **Contact Email**: Update the email in the footer

### Styling

Modify `styles.css` to adjust:
- Color scheme (update CSS variables in `:root`)
- Fonts (change Google Fonts imports in `index.html`)
- Layout and spacing

## RSVP Functionality

The RSVP form:
- Validates email addresses
- Stores responses in browser localStorage
- Prevents duplicate submissions (updates existing RSVP if same email)
- Shows/hides guest count field based on attendance
- Displays a success message after submission

## Viewing RSVPs

To view all collected RSVPs, open the browser console and run:
```javascript
viewAllRSVPs()
```

To export RSVPs as a JSON file:
```javascript
exportRSVPs()
```

## Files

- `index.html` - Main HTML structure with hero, details, and RSVP sections
- `styles.css` - Elegant wedding-themed styling
- `script.js` - RSVP form handling and localStorage management
- `package.json` - Project configuration

## Notes

- RSVPs are stored locally in the browser's localStorage
- For production use, consider integrating with a backend service or email API
- The current implementation works entirely client-side with no server required

Enjoy your special day! 💍✨
# wedding-website
