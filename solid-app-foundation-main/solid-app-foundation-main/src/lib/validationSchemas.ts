import { z } from 'zod';

export const signupSchema = z.object({
  firstName: z.string()
    .trim()
    .nonempty({ message: "First name is required" })
    .regex(/^[A-Za-z]+$/, { message: "First name must contain only letters" })
    .max(50, { message: "First name must be less than 50 characters" }),
  
  lastName: z.string()
    .trim()
    .nonempty({ message: "Last name is required" })
    .regex(/^[A-Za-z]+$/, { message: "Last name must contain only letters" })
    .max(50, { message: "Last name must be less than 50 characters" }),
  
  email: z.string()
    .trim()
    .email({ message: "Invalid email format" })
    .max(255, { message: "Email must be less than 255 characters" }),
  
  phoneNumber: z.string()
    .trim()
    .regex(/^\d{10}$/, { message: "Phone number must be exactly 10 digits" }),
  
  dateOfBirth: z.string()
    .nonempty({ message: "Date of birth is required" })
    .refine((date) => {
      const parsed = new Date(date);
      return !isNaN(parsed.getTime()) && parsed < new Date();
    }, { message: "Invalid date of birth" })
    .refine((date) => {
      const age = new Date().getFullYear() - new Date(date).getFullYear();
      return age >= 13;
    }, { message: "You must be at least 13 years old" }),
  
  password: z.string()
    .min(6, { message: "Password must be at least 6 characters" })
    .max(100, { message: "Password must be less than 100 characters" }),
  
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export const loginSchema = z.object({
  email: z.string()
    .trim()
    .email({ message: "Invalid email format" }),
  
  password: z.string()
    .nonempty({ message: "Password is required" }),
});

export const profileUpdateSchema = z.object({
  firstName: z.string()
    .trim()
    .nonempty({ message: "First name is required" })
    .regex(/^[A-Za-z]+$/, { message: "First name must contain only letters" })
    .max(50, { message: "First name must be less than 50 characters" }),
  
  lastName: z.string()
    .trim()
    .nonempty({ message: "Last name is required" })
    .regex(/^[A-Za-z]+$/, { message: "Last name must contain only letters" })
    .max(50, { message: "Last name must be less than 50 characters" }),
  
  phoneNumber: z.string()
    .trim()
    .regex(/^\d{10}$/, { message: "Phone number must be exactly 10 digits" }),
  
  dateOfBirth: z.string()
    .nonempty({ message: "Date of birth is required" })
    .refine((date) => {
      const parsed = new Date(date);
      return !isNaN(parsed.getTime()) && parsed < new Date();
    }, { message: "Invalid date of birth" }),
});

export type SignupFormData = z.infer<typeof signupSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type ProfileUpdateFormData = z.infer<typeof profileUpdateSchema>;
