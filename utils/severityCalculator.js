export const getPHQ9Severity = (score) => {
  if (score <= 9) return "low";
  if (score <= 19) return "moderate";
  return "high";
};

export const getGAD7Severity = (score) => {
  if (score <= 9) return "low";
  if (score <= 14) return "moderate";
  return "high";
};