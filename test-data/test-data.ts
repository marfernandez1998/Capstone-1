export interface RegistrationData {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export interface PaymentData {
  nameOnCard: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

export function createRegistrationData(): RegistrationData {
  const unique = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    name: `Playwright User ${unique}`,
    email: `playwright.${unique}@example.com`,
    password: `Test-${unique}!`,
    firstName: 'Playwright',
    lastName: 'Tester',
    country: 'United States',
    state: 'California',
    city: 'Los Angeles',
    zipcode: '90001',
    mobileNumber: '5551234567',
  };
}

export const invalidLoginCases = [
  { email: 'unknown@example.com', password: 'wrong-password' },
  { email: 'unknown+second@example.com', password: 'wrong-password' },
];

export const productSearchTerms = ['top', 'dress'];

export const testPayment: PaymentData = {
  nameOnCard: 'Playwright Tester',
  cardNumber: '4111111111111111',
  cvc: '123',
  expiryMonth: '12',
  expiryYear: '2030',
};
