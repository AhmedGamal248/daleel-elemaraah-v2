export function getWhatsAppUrl(phone) {
  const digits = phone.replace(/\D/g, "");
  const internationalPhone = digits.startsWith("0")
    ? `966${digits.slice(1)}`
    : digits;

  return `https://wa.me/${internationalPhone}`;
}
