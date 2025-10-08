/**
 * WhatsApp Integration Module
 * Handles sending approval and rejection messages via WhatsApp Cloud API
 */

// WhatsApp Cloud API Configuration
const WHATSAPP_API_URL = import.meta.env.VITE_WHATSAPP_API_URL || 'https://graph.facebook.com/v18.0';
const WHATSAPP_PHONE_ID = import.meta.env.VITE_WHATSAPP_PHONE_ID;
const WHATSAPP_ACCESS_TOKEN = import.meta.env.VITE_WHATSAPP_ACCESS_TOKEN;

export interface WhatsAppMessageResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Format phone number to international format
 * Adds country code if not present
 */
export const formatPhoneNumber = (phone: string): string => {
  // Remove all non-numeric characters
  let cleaned = phone.replace(/\D/g, '');
  
  // If number starts with 0, remove it
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }
  
  // If number doesn't start with country code, add +91 (India)
  if (!cleaned.startsWith('91') && cleaned.length === 10) {
    cleaned = '91' + cleaned;
  }
  
  // Add + prefix if not present
  if (!cleaned.startsWith('+')) {
    cleaned = '+' + cleaned;
  }
  
  return cleaned;
};

/**
 * Send WhatsApp message using Cloud API
 */
const sendWhatsAppMessage = async (
  phoneNumber: string,
  message: string
): Promise<WhatsAppMessageResult> => {
  try {
    // Validate configuration
    if (!WHATSAPP_PHONE_ID || !WHATSAPP_ACCESS_TOKEN) {
      console.warn('WhatsApp API credentials not configured. Message will be logged only.');
      console.log('Would send to:', phoneNumber);
      console.log('Message:', message);
      
      // Return success in development mode
      if (import.meta.env.DEV) {
        return {
          success: true,
          messageId: 'dev-mock-' + Date.now(),
        };
      }
      
      return {
        success: false,
        error: 'WhatsApp API credentials not configured',
      };
    }

    const formattedNumber = formatPhoneNumber(phoneNumber);
    
    const response = await fetch(`${WHATSAPP_API_URL}/${WHATSAPP_PHONE_ID}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: formattedNumber,
        type: 'text',
        text: {
          preview_url: false,
          body: message,
        },
      }),
    });

    const data = await response.json();

    if (response.ok && data.messages && data.messages[0]) {
      return {
        success: true,
        messageId: data.messages[0].id,
      };
    } else {
      return {
        success: false,
        error: data.error?.message || 'Failed to send WhatsApp message',
      };
    }
  } catch (error) {
    console.error('WhatsApp API Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
};

/**
 * Send approval message to user
 */
export const sendApprovalMessage = async (
  studentName: string,
  regID: string,
  phoneNumber: string
): Promise<WhatsAppMessageResult> => {
  const message = `🏊‍♂️ Vivekanandha Swimming Pool Junior Swim Fest

Hello ${studentName},

Your registration (ID: ${regID}) has been approved.

See you at the event! 🎉

Thank you for registering!`;

  return sendWhatsAppMessage(phoneNumber, message);
};

/**
 * Send rejection message to user with reason
 */
export const sendRejectionMessage = async (
  studentName: string,
  regID: string,
  phoneNumber: string,
  reason: string
): Promise<WhatsAppMessageResult> => {
  const message = `🏊‍♂️ Vivekanandha Swimming Pool Junior Swim Fest

Hello ${studentName},

Unfortunately, your registration (ID: ${regID}) has been rejected.

Reason: ${reason}

You may contact the management for further clarification.

Thank you for your understanding.`;

  return sendWhatsAppMessage(phoneNumber, message);
};

/**
 * Alternative: Open WhatsApp Web/App with pre-filled message
 * This is a fallback method that opens WhatsApp in browser/app
 * User needs to manually click send
 */
export const openWhatsAppWithMessage = (phoneNumber: string, message: string): void => {
  const formattedNumber = formatPhoneNumber(phoneNumber).replace('+', '');
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${formattedNumber}?text=${encodedMessage}`;
  window.open(url, '_blank');
};

/**
 * For development/testing: Log message instead of sending
 */
export const logWhatsAppMessage = (
  phoneNumber: string,
  message: string,
  type: 'approval' | 'rejection'
): void => {
  console.group(`📱 WhatsApp ${type.toUpperCase()} Message`);
  console.log('To:', formatPhoneNumber(phoneNumber));
  console.log('Message:');
  console.log(message);
  console.groupEnd();
};
