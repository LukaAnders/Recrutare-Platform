
/**
 * Asaas Integration Service Mock
 * In a production app, these would be real fetch/axios calls to Asaas API
 */
export const asaasService = {
  createCustomer: async (name: string, email: string) => {
    console.log(`[Asaas] Creating customer: ${name}`);
    return { id: `cus_${Math.random().toString(36).substr(2, 9)}` };
  },

  createPayment: async (customerId: string, value: number) => {
    console.log(`[Asaas] Creating payment of R$ ${value} for ${customerId}`);
    return { id: `pay_${Math.random().toString(36).substr(2, 9)}`, status: 'PENDING' };
  },

  checkPaymentStatus: async (paymentId: string) => {
    // Random status for demo
    const statuses = ['PENDING', 'RECEIVED', 'OVERDUE'];
    return statuses[Math.floor(Math.random() * statuses.length)];
  }
};
