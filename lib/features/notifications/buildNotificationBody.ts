const MAX_BODY_LENGTH = 120;

function truncate(value: string, maxLength: number): string {
  if (value.length <= maxLength) {
    return value;
  }
  return `${value.slice(0, maxLength - 1).trimEnd()}…`;
}

export function buildNotificationBody(
  description: string | undefined,
  categoryName: string | undefined,
): string {
  const trimmedDescription = description?.trim();

  if (trimmedDescription) {
    return truncate(trimmedDescription, MAX_BODY_LENGTH);
  }

  if (categoryName) {
    return `Neues Event in ${categoryName}`;
  }

  return 'Neues Event in Fulda';
}
