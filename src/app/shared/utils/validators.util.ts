import { AbstractControl, ValidationErrors, ValidatorFn, FormGroup } from '@angular/forms';

export class ValidatorsUtil {
  static required(message: string = 'This field is required'): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value || control.value.toString().trim() === '') {
        return { required: message };
      }
      return null;
    };
  }

  static email(control: AbstractControl): ValidationErrors | null {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!control.value) {
      return null;
    }
    return emailPattern.test(control.value) ? null : { email: 'Please enter a valid email address' };
  }

  static minLength(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      return control.value.length >= min ? null : { 
        minlength: `Minimum length is ${min} characters` 
      };
    };
  }

  static passwordMatch(controlName: string, matchingControlName: string): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const group = formGroup as FormGroup;
      const control = group.get(controlName);
      const matchingControl = group.get(matchingControlName);

      if (!control || !matchingControl) {
        return null;
      }

      if (control.value !== matchingControl.value) {
        matchingControl.setErrors({ passwordMismatch: 'Passwords do not match' });
        return { passwordMismatch: 'Passwords do not match' };
      } else {
        matchingControl.setErrors(null);
        return null;
      }
    };
  }

  static strongPassword(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const hasUpperCase = /[A-Z]/.test(control.value);
    const hasLowerCase = /[a-z]/.test(control.value);
    const hasNumeric = /[0-9]/.test(control.value);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(control.value);

    const errors: ValidationErrors = {};

    if (!hasUpperCase) {
      errors['uppercase'] = 'Password must contain at least one uppercase letter';
    }
    if (!hasLowerCase) {
      errors['lowercase'] = 'Password must contain at least one lowercase letter';
    }
    if (!hasNumeric) {
      errors['numeric'] = 'Password must contain at least one number';
    }
    if (!hasSpecialChar) {
      errors['specialChar'] = 'Password must contain at least one special character';
    }
    if (control.value.length < 8) {
      errors['minLength'] = 'Password must be at least 8 characters long';
    }

    return Object.keys(errors).length > 0 ? errors : null;
  }

  static numeric(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }
    return !isNaN(Number(control.value)) ? null : { numeric: 'Please enter a valid number' };
  }

  static min(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const numValue = Number(control.value);
      return numValue >= min ? null : { min: `Value must be at least ${min}` };
    };
  }

  static max(max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const numValue = Number(control.value);
      return numValue <= max ? null : { max: `Value must be at most ${max}` };
    };
  }
}
