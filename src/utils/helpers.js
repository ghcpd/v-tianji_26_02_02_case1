// Helper utilities

export const formatDate = (date) => {
  let formatted = new Date(date).toLocaleDateString();
  return formatted;
};

export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
