/**
 * WhatsApp Integration Script
 * Handles WhatsApp Business API connection
 */

// Configuration
const WHATSAPP_CONFIG = {
    phoneNumber: '919354811296', // Primary contact number
    defaultMessage: 'Hello! I would like to enquire about Harmonious Techsol services. Please provide me with more information.',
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
            <svg class="whatsapp-icon" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                <path fill="white" d="M16 0C7.164 0 0 7.164 0 16c0 2.825.738 5.48 2.028 7.784L0 32l8.384-2.196A15.93 15.93 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.333c-2.44 0-4.73-.656-6.703-1.796l-.48-.288-4.972 1.304 1.328-4.852-.316-.496A13.267 13.267 0 012.667 16c0-7.364 5.97-13.333 13.333-13.333S29.333 8.636 29.333 16 23.364 29.333 16 29.333z"/>
                <path fill="white" d="M23.197 19.803c-.384-.192-2.272-1.12-2.624-1.248-.352-.128-.608-.192-.864.192-.256.384-.992 1.248-1.216 1.504-.224.256-.448.288-.832.096-.384-.192-1.624-.6-3.092-1.908-1.144-.992-1.916-2.22-2.14-2.604-.224-.384-.024-.592.168-.784.172-.172.384-.448.576-.672.192-.224.256-.384.384-.64.128-.256.064-.48-.032-.672-.096-.192-.864-2.084-1.184-2.852-.312-.748-.628-.648-.864-.66-.224-.012-.48-.012-.736-.012s-.672.096-1.024.48c-.352.384-1.344 1.312-1.344 3.2s1.376 3.712 1.568 3.968c.192.256 2.708 4.136 6.564 5.8.916.396 1.632.632 2.188.808.92.292 1.756.252 2.42.152.736-.112 2.272-.928 2.592-1.824.32-.896.32-1.664.224-1.824-.096-.16-.352-.256-.736-.448z"/>
            </svg>
        </a>
        <div class="whatsapp-label">Send Message</div>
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
    
    // Customize message based on page with professional enquiry format
    let message = WHATSAPP_CONFIG.defaultMessage;
    
    if (pageTitle.includes('Services')) {
        message = 'Hello! I would like to enquire about your digital payment services.\n\nI am interested in:\n• Mobile Recharge\n• Bill Payments\n• AEPS Banking\n• Money Transfer\n\nPlease provide me with complete details and pricing.';
    } else if (pageTitle.includes('Earnings')) {
        message = 'Hello! I would like to enquire about becoming a retailer with Harmonious Techsol.\n\nI want to know:\n• Commission rates\n• Registration process\n• Investment required\n• Training & support\n\nPlease guide me on how to get started.';
    } else if (pageTitle.includes('Contact')) {
        message = 'Hello! I would like to enquire about Harmonious Techsol services.\n\nI need information about:\n• Your services\n• Pricing\n• Registration process\n\nPlease contact me at your earliest convenience.';
    } else if (pageTitle.includes('Dashboard')) {
        message = 'Hello! I need assistance with the dashboard.\n\nI would like help with:\n• Dashboard features\n• Transaction management\n• Reports & analytics\n\nPlease provide support.';
    } else if (pageTitle.includes('About')) {
        message = 'Hello! I would like to enquire about Harmonious Techsol.\n\nI want to know more about:\n• Your company\n• Services offered\n• Business partnership opportunities\n\nPlease share complete information.';
    } else if (pageTitle.includes('Testimonials')) {
        message = 'Hello! I saw your testimonials and I am impressed.\n\nI would like to enquire about:\n• Joining as a retailer\n• Success stories\n• Earning potential\n\nPlease provide me with more details.';
    } else {
        // Home page or other pages
        message = 'Hello! I would like to enquire about Harmonious Techsol services.\n\nI am interested in:\n• Digital payment solutions\n• Retailer partnership\n• Commission structure\n\nPlease provide complete information and guide me on next steps.';
    }
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL (works on both mobile and desktop)
    // Using api.whatsapp.com for better compatibility
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const whatsappUrl = isMobile 
        ? `whatsapp://send?phone=${WHATSAPP_CONFIG.phoneNumber}&text=${encodedMessage}`
        : `https://web.whatsapp.com/send?phone=${WHATSAPP_CONFIG.phoneNumber}&text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    // Track event (if analytics is available)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            'event_category': 'engagement',
            'event_label': pageTitle,
            'value': 1
        });
    }
    
    // Console log for debugging
    console.log('WhatsApp opened with message:', message);
    console.log('Phone number:', WHATSAPP_CONFIG.phoneNumber);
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
