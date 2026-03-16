import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { SecurityService } from '../../../../core/services/security.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule, RouterModule],
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent {
    registerForm: FormGroup;
    loading = false;
    submitted = false;
    error = '';

    constructor(
        private fb: FormBuilder,
        private router: Router,
        private security: SecurityService
    ) {
        this.registerForm = this.fb.group({
            nom: ['', [Validators.required, Validators.minLength(2)]],
            prenom: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            phone: ['', [Validators.required, Validators.pattern(/^[0-9\s\-\+\(\)]+$/)]],
            dateNaissance: ['', Validators.required],
            password: ['', [Validators.required, Validators.minLength(6)]],
            confirmPassword: ['', [Validators.required, Validators.minLength(6)]],
            acceptTerms: [false, Validators.requiredTrue]
        });
    }

    onSubmit() {
        this.submitted = true;
        this.error = '';

        if (this.registerForm.invalid) {
            return;
        }

        const formData = this.registerForm.value;
        if (formData.password !== formData.confirmPassword) {
            this.error = 'Les mots de passe ne correspondent pas';
            return;
        }

        this.loading = true;

        // Enregistrement du patient
        this.security.register(formData).subscribe({
            next: (user) => {
                console.log('Enregistrement réussi:', user);
                // Rediriger vers la page de connexion avec un message de succès
                this.router.navigate(['/public/login'], {
                    queryParams: { registered: true }
                });
            },
            error: (error) => {
                this.error = 'Une erreur est survenue lors de l\'enregistrement';
                this.loading = false;
            }
        });
    }
}
