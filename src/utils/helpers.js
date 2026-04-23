// Format currency — e.g. 1800.90 → £ 1,800.90
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(amount);
};

// Format date — e.g. "2021-08-19" → "19 Aug 2021"
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

// Calculate payment due date from created date + payment terms
export const calcPaymentDue = (createdAt, paymentTerms) => {
  const date = new Date(createdAt);
  date.setDate(date.getDate() + Number(paymentTerms));
  return date.toISOString().split('T')[0];
};

// Generate a random invoice ID — e.g. "RT3080"
export const generateId = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const letter1 = letters[Math.floor(Math.random() * 26)];
  const letter2 = letters[Math.floor(Math.random() * 26)];
  const numbers = Math.floor(Math.random() * 9000) + 1000;
  return `${letter1}${letter2}${numbers}`;
};

// Calculate invoice total from items array
export const calcTotal = (items) => {
  return items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
};