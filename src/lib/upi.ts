// UPI Payment Configuration - DO NOT MODIFY
const UPI_ID = 'umamaheswari.killi@ybl';
const PAYEE_NAME = 'Killi Uma Maheswari';
const PAYEE_PHONE = '6303075443';

/**
 * Generates a UPI payment link with fixed amount (non-editable)
 * Format: upi://pay?pa=UPI_ID&pn=NAME&am=AMOUNT&cu=INR&tn=NOTE
 */
export const generateUPILink = (amount: number, regID: string, participantName?: string): string => {
  // Ensure amount is a valid number with 2 decimal places
  const fixedAmount = Number(amount).toFixed(2);
  
  // Include participant name in transaction note if provided
  const note = participantName 
    ? `Swim Fest ${regID} - ${participantName}`
    : `Swim Fest Registration ${regID}`;
  
  const params = new URLSearchParams({
    pa: UPI_ID,                                    // Payment Address
    pn: PAYEE_NAME,                                // Payee Name
    am: fixedAmount,                               // Amount (fixed, non-editable)
    cu: 'INR',                                     // Currency
    tn: note,                                      // Transaction Note with participant name
  });
  
  return `upi://pay?${params.toString()}`;
};

/**
 * Generates a QR code for the UPI payment link
 * QR code size: 400x400 for better scanning
 * Uses external API to generate crisp, scannable QR codes
 */
export const generateQRCode = async (upiLink: string): Promise<string> => {
  const encoded = encodeURIComponent(upiLink);
  // Use high-quality QR code with error correction
  return `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encoded}&ecc=M`;
};

/**
 * Get UPI details for display/fallback
 */
export const getUPIDetails = () => ({
  upiId: UPI_ID,
  payeeName: PAYEE_NAME,
  phone: PAYEE_PHONE,
});
