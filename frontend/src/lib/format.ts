export function formatDate(input?: string | null) {
  if (!input) {
    return 'ยังไม่เผยแพร่';
  }

  return new Intl.DateTimeFormat('th-TH', {
    dateStyle: 'medium',
  }).format(new Date(input));
}
