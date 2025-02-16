export const toKebabCase = (str: string): string => {
  return str
    .trim() // Remove leading/trailing spaces
    .toLowerCase() // Convert to lowercase
    .replace(/[^a-zA-Z0-9$ ]/g, '') // Remove special characters except spaces & $
    .replace(/\s+/g, '-'); // Replace spaces with hyphens
};
