// Validation utilities for the DNA Investment platform

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export function validateEmail(email: string): ValidationResult {
  const errors: string[] = [];
  
  if (!email) {
    errors.push("Email is required");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("Invalid email format");
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validatePhone(phone: string): ValidationResult {
  const errors: string[] = [];
  
  if (!phone) {
    errors.push("Phone number is required");
  } else if (!/^[+]?[\d\s-]{10,15}$/.test(phone)) {
    errors.push("Invalid phone number format");
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validatePassword(password: string): ValidationResult {
  const errors: string[] = [];
  
  if (!password) {
    errors.push("Password is required");
  } else if (password.length < 8) {
    errors.push("Password must be at least 8 characters");
  } else if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  } else if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  } else if (!/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number");
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validateInvestmentAmount(amount: number, minInvestment: number): ValidationResult {
  const errors: string[] = [];
  
  if (isNaN(amount) || amount <= 0) {
    errors.push("Investment amount must be a positive number");
  } else if (amount < minInvestment) {
    errors.push(`Minimum investment is ₹${minInvestment.toLocaleString("en-IN")}`);
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validateIndianPan(pan: string): ValidationResult {
  const errors: string[] = [];
  
  if (!pan) {
    errors.push("PAN number is required");
  } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan)) {
    errors.push("Invalid PAN number format");
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/<[^>]*>/g, "");
}

export function validateRequired(value: any, fieldName: string): ValidationResult {
  const errors: string[] = [];
  
  if (value === null || value === undefined || value === "") {
    errors.push(`${fieldName} is required`);
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}
