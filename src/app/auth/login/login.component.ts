import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit{
  loginForm!: FormGroup;
  showPassword = false;
  passwordChecks = {
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
    minLength: false
  };


  constructor(
    private auth: AuthService, 
    private router: Router,
    private fb: FormBuilder
  ){

  }

  ngOnInit(): void {
    this.loadForm();
  }

  loadForm() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [
        Validators.required,
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)
      ]]
    });
  }

  checkPasswordStrength() {
    const password = this.loginForm.get('password')?.value || '';
    this.passwordChecks.uppercase = /[A-Z]/.test(password);
    this.passwordChecks.lowercase = /[a-z]/.test(password);
    this.passwordChecks.number = /[0-9]/.test(password);
    this.passwordChecks.specialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    this.passwordChecks.minLength = password.length >= 8;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
     if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      if (this.auth.login(username, password)) {
        this.router.navigate(['/dashboard/home']);
      } else {
        alert('Invalid credentials');
      }
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

}
