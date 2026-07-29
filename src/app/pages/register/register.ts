import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { RouterLink } from '@angular/router';

function matchPasswordValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.parent?.get('password');
  return password && control.value !== password.value ? { matchPassword: true } : null;
}

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private fb = inject(FormBuilder);

  protected form = this.fb.nonNullable.group({
    namaLengkap: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    konfirmasiPassword: ['', [Validators.required, matchPasswordValidator]],
  });

  protected onSubmit(): void {
    if (this.form.invalid) return;
    console.log('Register payload:', this.form.getRawValue());
  }
}
