/**
 * WhatsApp Integration Script
 * Handles WhatsApp Business API connection
 */

// Configuration
const WHATSAPP_CONFIG = {
    phoneNumber: '919354871296', // Primary contact number
    defaultMessage: 'Hello! I am interested in learning more about Harmonious Techsol services.',
    businessName: 'Harmonious Techsol'
};

/**
 * Initialize WhatsApp button
 */
function initWhatsApp() {
    // Create WhatsApp floating button
    const whatsappFloat = document.createElement('div');
    whatsappFloat.className = 'whatsapp-float';
    whatsappFloat.setAttribute('role', 'button');
    whatsappFloat.setAttribute('aria-label', 'Chat with us on WhatsApp');
    
    whatsappFloat.innerHTML = `
        <a href="#" class="whatsapp-button" id="whatsappBtn" aria-label="Open WhatsApp chat">
            <svg class="whatsapp-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
        </a>
        <div class="whatsapp-tooltip">Chat with us on WhatsApp</div>
    `;
    
    // Append to body
    document.body.appendChild(whatsappFloat);
    
    // Add click event listener
    const whatsappBtn = document.getElementById('whatsappBtn');
    whatsappBtn.addEventListener('click', handleWhatsAppClick);
}

/**
 * Handle WhatsApp button click
 */
function handleWhatsAppClick(e) {
    e.preventDefault();
    
    // Get current page info for context
    const pageTitle = document.title;
    const pageUrl = window.location.href;
    
    // Customize message based on page
    let message = WHATSAPP_CONFIG.defaultMessage;
    
    if (pageTitle.includes('Services')) {
        message = 'Hello! I would like to know more about your digital services.';
    } else if (pageTitle.includes('Earnings')) {
        message = 'Hello! I am interested in becoming a retailer and earning commissions.';
    } else if (pageTitle.includes('Contact')) {
        message = 'Hello! I would like to get in touch with your team.';
    } else if (pageTitle.includes('Dashboard')) {
        message = 'Hello! I need help with the dashboard features.';
    } else if (pageTitle.includes('About')) {
        message = 'Hello! I would like to know more about Harmonious Techsol.';
    }
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL (works on both mobile and desktop)
    const whatsappUrl = `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in new window
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    // Track event (if analytics is available)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            'event_category': 'engagement',
            'event_label': pageTitle,
            'value': 1
        });
    }
}

/**
 * Initialize when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWhatsApp);
} else {
    initWhatsApp();
}

// Export for use in other scripts if needed
window.WhatsAppIntegration = {
    config: WHATSAPP_CONFIG,
    openChat: handleWhatsAppClick
};
