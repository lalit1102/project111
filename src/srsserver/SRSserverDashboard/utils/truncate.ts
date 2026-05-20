export const truncateText = (
  text: string,
  length = 40
) => {
  if (text.length <= length) return text;

  return text.slice(0, length) + "...";
};