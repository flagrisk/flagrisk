export const generateAvatarUrl = (input: string) => {
  // Helper to get random hex color (6 chars)
  function getRandomColor() {
    return Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, '0');
  }

  // Trim and get first non-space character or fallback 'A'
  const firstChar = (input.trim()[0] || 'A').toUpperCase();

  const bgColor = getRandomColor();

  // Build the URL using ui-avatars.com API
  const url = `https://ui-avatars.com/api/?name=${encodeURIComponent(firstChar)}&size=200&background=${bgColor}&color=fff&rounded=true`;

  return url;
};
