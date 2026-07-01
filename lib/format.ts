export function formatEventDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  const day = date.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
  const time = date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  return `${day}, ${time} Uhr`;
}

export function formatEventDateTimeLong(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatEventDateRange(start: string, end: string | null): string {
  const startFormatted = formatEventDateTimeLong(start);

  if (!end) {
    return startFormatted;
  }

  const startDate = new Date(start);
  const endDate = new Date(end);
  const sameDay =
    startDate.getFullYear() === endDate.getFullYear() &&
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getDate() === endDate.getDate();

  if (sameDay) {
    const endTime = endDate.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    return `${startFormatted} – ${endTime} Uhr`;
  }

  return `${startFormatted}\nbis ${formatEventDateTimeLong(end)}`;
}

export function formatPrice(price: string | null): string {
  if (!price) {
    return 'Preis auf Anfrage';
  }
  return price;
}
