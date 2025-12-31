
export interface PaymentResult {
  success: boolean;
  transactionId: string;
  error?: string;
}

export const paymentService = {
  async processPayment(amount: number, cardDetails: any): Promise<PaymentResult> {
    console.log(`[Payment Gateway] Authorizing $${amount.toFixed(2)}...`);
    
    // Simulate complex gateway verification delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Simple mock logic: require 16 digits for card number
    const cardNumClean = cardDetails.cardNum.replace(/\s/g, '');
    if (cardNumClean.length < 16) {
      return { 
        success: false, 
        transactionId: '', 
        error: 'Declined: Invalid Card Number (Length mismatch)' 
      };
    }

    // Simulate random bank rejection (5% chance)
    if (Math.random() < 0.05) {
      return {
        success: false,
        transactionId: '',
        error: 'Declined: Insufficient spectral funds'
      };
    }

    return {
      success: true,
      transactionId: `TXN-${Math.random().toString(36).toUpperCase().substr(2, 12)}`
    };
  }
};
