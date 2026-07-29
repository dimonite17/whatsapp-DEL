export const contacts = [
  { id: 1, name: "Alice Johnson", phone: "+1 555 123 4567", category: "Personal", health: 95, hasWhatsapp: true },
  { id: 2, name: "Bob Smith", phone: "+1 555 987 6543", category: "Business", health: 80, hasWhatsapp: true },
  { id: 3, name: "Charlie Davis", phone: "+44 7700 900077", category: "Personal", health: 60, hasWhatsapp: false },
  { id: 4, name: "Diana Prince", phone: "+1 555 111 2222", category: "VIP", health: 100, hasWhatsapp: true },
  { id: 5, name: "Evan Wright", phone: "+1 555 333 4444", category: "Unknown", health: 40, hasWhatsapp: false },
  { id: 6, name: "Bob Smith", phone: "+1 555 987 6543", category: "Business", health: 80, hasWhatsapp: true, isDuplicate: true },
  { id: 7, name: "", phone: "+1 555 000 0000", category: "Unknown", health: 10, hasWhatsapp: false, isInvalid: true },
];

export const stats = {
  total: 1432,
  duplicates: 142,
  inactive: 68,
  empty: 93,
  healthScore: 82
};
