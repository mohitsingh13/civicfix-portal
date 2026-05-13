// src/utils/generateId.js

export const generateGrievanceId = () => {
  const year = new Date().getFullYear();
  // Generates a random 4-digit number
  const randomNum = Math.floor(1000 + Math.random() * 9000); 
  return `CF-${year}-${randomNum}`;
};