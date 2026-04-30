# WhatsApp Integration Documentation

## Overview
This document explains the WhatsApp Business API integration implemented across all pages of the Harmonious Techsol website.

## Features Implemented

### 1. **Floating WhatsApp Button**
- A fixed floating button appears on the bottom-right corner of every page
- Beautiful green gradient design matching WhatsApp's brand colors
- Smooth pulse animation to attract attention
- Fully responsive on all devices (desktop, tablet, mobile)

### 2. **Smart Contextual Messaging**
The integration automatically customizes the WhatsApp message based on the current page:

- **Home Page**: "Hello! I am interested in learning more about Harmonious Techsol services."
- **Services Page**: "Hello! I would like to know more about your digital services."
- **Earnings Page**: "Hello! I am interested in becoming a retailer and earning commissions."
- **Contact Page**: "Hello! I would like to get in touch with your team."
- **Dashboard Page**: "Hello! I need help with the dashboard features."
- **About Page**: "Hello! I would like to know more about Harmonious Techsol."

### 3. **WhatsApp Business API Connection**
- Uses the official WhatsApp Web API (`wa.me`)
- Works seamlessly on both mobile and desktop
- Opens WhatsApp app on mobile devices
- Opens WhatsApp Web on desktop browsers
- Pre-filled message for better user experience

### 4. **Accessibility Features**
- ARIA labels for screen readers
- Keyboard navigation support
- Focus indicators for accessibility
- Tooltip on hover showing "Chat with us on WhatsApp"

### 5. **Performance Optimized**
- Lightweight CSS and JavaScript
- No external dependencies
- Fast loading time
- Smooth animations using CSS transforms

## Files Created

### 1. `whatsapp.css`
Contains all styling for the WhatsApp floating button:
- Button positioning and design
- Pulse animation
- Hover effects
- Tooltip styling
- Mobile responsive styles
- Dark mode support

### 2. `whatsapp.js`
JavaScript functionality for WhatsApp integration:
- Button initialization
- Click event handling
- Contextual message generation
- WhatsApp URL creation
- Analytics tracking (if Google Analytics is present)

## Configuration

### Phone Number
The primary WhatsApp number is configured in `whatsapp.js`:
```javascript
const WHATSAPP_CONFIG = {
    phoneNumber: '919354871296', // Primary contact number
    defaultMessage: 'Hello! I am interested in learning more about Harmonious Techsol services.',
    businessName: 'Harmonious Techsol'
};
```

### Changing the Phone Number
To update the WhatsApp contact number:
1. Open `fintech-website/public/whatsapp.js`
2. Locate the `WHATSAPP_CONFIG` object
3. Update the `phoneNumber` field (format: country code + number, no spaces or special characters)
4. Example: For +91 93548 11296, use: `919354811296`

### Customizing Messages
To customize the default or page-specific messages:
1. Open `fintech-website/public/whatsapp.js`
2. Locate the `handleWhatsAppClick` function
3. Modify the message conditions based on page titles
4. Update the `defaultMessage` in `WHATSAPP_CONFIG` for the fallback message

## Integration on Pages

All HTML pages have been updated with:

### In the `<head>` section:
```html
<link rel="stylesheet" href="whatsapp.css">
```

### Before closing `</body>` tag:
```html
<script src="whatsapp.js"></script>
```

### Pages Updated:
✅ index.html
✅ about.html
✅ services.html
✅ contact.html
✅ dashboard.html
✅ earnings.html
✅ testimonials.html

## How It Works

1. **Page Load**: When a page loads, `whatsapp.js` automatically creates and injects the floating button into the DOM
2. **User Interaction**: When a user clicks the button, the script:
   - Detects the current page
   - Generates an appropriate message
   - Encodes the message for URL
   - Opens WhatsApp with the pre-filled message
3. **WhatsApp Opens**: 
   - On mobile: Opens the WhatsApp app
   - On desktop: Opens WhatsApp Web in a new tab

## Testing

### Desktop Testing:
1. Open any page in a web browser
2. Look for the green WhatsApp button in the bottom-right corner
3. Hover to see the tooltip
4. Click to open WhatsApp Web with pre-filled message

### Mobile Testing:
1. Open any page on a mobile device
2. The button should be visible and properly sized
3. Tap the button
4. WhatsApp app should open with the pre-filled message

## Browser Compatibility

✅ Chrome/Edge (Desktop & Mobile)
✅ Firefox (Desktop & Mobile)
✅ Safari (Desktop & Mobile)
✅ Opera
✅ Samsung Internet
✅ UC Browser

## WhatsApp Business API

The integration uses the official WhatsApp Click to Chat API:
- **URL Format**: `https://wa.me/<phone_number>?text=<message>`
- **Documentation**: https://faq.whatsapp.com/5913398998672934
- **No API Key Required**: This is a free, public API provided by WhatsApp

## Analytics Tracking

The integration includes optional Google Analytics tracking:
- Event Category: `engagement`
- Event Action: `whatsapp_click`
- Event Label: Current page title
- Value: 1

To enable analytics tracking, ensure Google Analytics (gtag.js) is installed on your website.

## Customization Options

### Change Button Position
In `whatsapp.css`, modify:
```css
.whatsapp-float {
    bottom: 30px;  /* Distance from bottom */
    right: 30px;   /* Distance from right */
}
```

### Change Button Size
In `whatsapp.css`, modify:
```css
.whatsapp-button {
    width: 60px;   /* Button width */
    height: 60px;  /* Button height */
}
```

### Change Button Colors
In `whatsapp.css`, modify:
```css
.whatsapp-button {
    background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
}
```

### Disable Pulse Animation
In `whatsapp.css`, remove or comment out:
```css
animation: pulse-whatsapp 2s infinite;
```

## Troubleshooting

### Button Not Appearing
1. Check browser console for JavaScript errors
2. Ensure `whatsapp.js` is loaded after the DOM
3. Verify CSS file is properly linked

### WhatsApp Not Opening
1. Verify phone number format (no spaces, dashes, or special characters)
2. Check if pop-up blocker is enabled
3. Ensure WhatsApp is installed (on mobile)

### Message Not Pre-filled
1. Check URL encoding in browser console
2. Verify message text doesn't contain special characters that break URLs
3. Test with a simple message first

## Security Considerations

✅ No sensitive data is transmitted
✅ Uses official WhatsApp API
✅ No third-party tracking scripts
✅ HTTPS compatible
✅ No cookies or local storage used

## Future Enhancements

Potential improvements for future versions:
- [ ] Add multiple phone numbers for different departments
- [ ] Implement business hours detection
- [ ] Add offline message queue
- [ ] Integrate with CRM system
- [ ] Add chat history tracking
- [ ] Implement automated responses
- [ ] Add language selection for messages

## Support

For technical support or questions about this integration:
- Email: harmonioustechsolpvtltd@gmail.com
- Phone: +91 93548 71296 / +91 93548 11296
- WhatsApp: Click the button! 😊

## License

This integration is part of the Harmonious Techsol website and follows the same license terms.

---

**Last Updated**: April 30, 2026
**Version**: 1.0.0
**Author**: Harmonious Techsol Development Team
