export interface FormValues {
  name: string;
  email: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function validateField(
  name: keyof FormValues,
  value: string
): string | undefined {
  const trimmed = value.trim();

  switch (name) {
    case "name":
      if (!trimmed) return "Name is required.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return undefined;

    case "email":
      if (!trimmed) return "Email is required.";
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmed)) return "Please enter a valid email address.";
      return undefined;

    case "message":
      if (!trimmed) return "Message is required.";
      if (trimmed.length < 10) return "Message must be at least 10 characters.";
      return undefined;

    default:
      return undefined;
  }
}

export function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const nameError = validateField("name", values.name);
  if (nameError) errors.name = nameError;

  const emailError = validateField("email", values.email);
  if (emailError) errors.email = emailError;

  const messageError = validateField("message", values.message);
  if (messageError) errors.message = messageError;

  return errors;
}

export function isFormValid(errors: FormErrors): boolean {
  return Object.keys(errors).length === 0;
}
