import { PaymentReceiverConfig, PaymentReceiverAccount } from '../types';
import { safeStorage } from './storage';

export const PAYMENT_CONFIG_STORAGE_KEY = 'quantum_admin_payment_receiver_config';

export const DEFAULT_PAYMENT_CONFIG: PaymentReceiverConfig = {
  activeAccountId: 'acc-upi-primary',
  emergencyCodFallbackAllowed: true,
  updatedAt: new Date().toISOString(),
  accounts: [
    {
      id: 'acc-upi-primary',
      type: 'upi_id',
      label: 'मालिक मुख्य Google Pay UPI (Primary)',
      isDefault: true,
      upiId: 'kmr660935@oksbi',
      payeeName: 'Mr aman',
      notes: 'दुकान का मुख्य UPI खाता - तुरंत सत्यापन',
      addedAt: '2026-01-10'
    },
    {
      id: 'acc-bank-primary',
      type: 'bank_transfer',
      label: 'मालिक करंट बैंक खाता (SBI Direct)',
      isDefault: false,
      bankName: 'State Bank of India',
      accountHolderName: 'Aman Kumar',
      accountNumber: '392019481029',
      ifscCode: 'SBIN0001234',
      branchName: 'Main City Branch',
      notes: 'बड़ी राशि व डायरेक्ट IMPS/NEFT के लिए',
      addedAt: '2026-01-15'
    }
  ]
};

// Event emitter to notify active tabs/components across the app when payment receiver changes
export const PAYMENT_CONFIG_CHANGE_EVENT = 'quantum_payment_config_changed';

export const getPaymentReceiverConfig = (): PaymentReceiverConfig => {
  const config = safeStorage.get<PaymentReceiverConfig>(
    PAYMENT_CONFIG_STORAGE_KEY,
    DEFAULT_PAYMENT_CONFIG
  );

  // Guarantee valid structure
  if (!config || !config.accounts || !Array.isArray(config.accounts) || config.accounts.length === 0) {
    return DEFAULT_PAYMENT_CONFIG;
  }

  // Ensure activeAccountId exists in accounts
  const hasActive = config.accounts.some(a => a.id === config.activeAccountId);
  if (!hasActive && config.accounts[0]) {
    config.activeAccountId = config.accounts[0].id;
  }

  return config;
};

export const savePaymentReceiverConfig = (config: PaymentReceiverConfig): boolean => {
  const updated: PaymentReceiverConfig = {
    ...config,
    updatedAt: new Date().toISOString()
  };
  
  const ok = safeStorage.set(PAYMENT_CONFIG_STORAGE_KEY, updated);
  
  if (typeof window !== 'undefined') {
    // Dispatch in-window custom event
    window.dispatchEvent(new CustomEvent(PAYMENT_CONFIG_CHANGE_EVENT, { detail: updated }));
  }
  
  return ok;
};

export const getActivePaymentReceiver = (): PaymentReceiverAccount => {
  const config = getPaymentReceiverConfig();
  const active = config.accounts.find(a => a.id === config.activeAccountId);
  return active || config.accounts[0] || DEFAULT_PAYMENT_CONFIG.accounts[0];
};

// Aliases for convenient importing
export const getPaymentConfig = getPaymentReceiverConfig;
export const savePaymentConfig = savePaymentReceiverConfig;
export type { PaymentReceiverConfig, PaymentReceiverAccount };
