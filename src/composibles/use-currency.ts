export function toCurrency(number: number, includeRupeeSymbol = true) {
  const formatter = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 3,
    minimumFractionDigits: 3,
    style: 'currency',
    currency: 'INR',
    currencyDisplay: 'narrowSymbol',
  });

  let formattedNumber = formatter.format(number);

  if (!includeRupeeSymbol) {
    // Remove the rupee symbol if not needed
    formattedNumber = formattedNumber.replace(/₹\s?/, '');
  }

  return formattedNumber;
}
