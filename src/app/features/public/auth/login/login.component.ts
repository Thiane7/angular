import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { SecurityService } from '../../../../core/services/security.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule, RouterModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent {
    loginForm: FormGroup;
    loading = false;
    submitted = false;
    error = '';
    returnUrl: string = '';

    constructor(
        private fb: FormBuilder,
        private router: Router,
        private route: ActivatedRoute,
        private security: SecurityService
    ) {
        this.loginForm = this.fb.group({
            login: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            role: ['patient', Validators.required]
        });

        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/private/dashbord';
    }

    onSubmit() {
        this.submitted = true;
        this.error = '';

        if (this.loginForm.invalid) {
            return;
        }

        this.loading = true;
        const { login, password, role } = this.loginForm.value;

        this.security.login(login, password, role).subscribe({
            next: (user) => {
                console.log('Connexion réussie:', user);
                // Redirection en fonction du rôle
                if (role === 'secretaire') {
                    this.router.navigate(['/admin/demandes']);
                } else {
                    this.router.navigateByUrl(this.returnUrl);
                }
            },
            error: (error) => {
                this.error = 'Email ou mot de passe incorrect';
                this.loading = false;
            }
        });
    }
}