import {Component, inject, signal} from '@angular/core';
import {form, FormField, submit, required, email} from '@angular/forms/signals';
import {NgLogoComponent} from '../shared/ng-logo/ng-logo.component';
import {Router} from '@angular/router';
import {HttpErrorResponse} from '@angular/common/http';
import {AuthService} from '../services/auth.service';
import {MessagesService} from '../shared/messages/messages.service';

@Component({
    selector: 'login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    imports: [FormField, NgLogoComponent],
})
export class LoginComponent {
    private auth = inject(AuthService);

  private router = inject(Router);

  private messages = inject(MessagesService);

    protected readonly model = signal({
        email: 'test@angular-university.io',
        password: 'test',
    });

    protected readonly loginForm = form(this.model, (s) => {
        required(s.email, {message: 'Email is required'});
        email(s.email, {message: 'Invalid email'});
        required(s.password, {message: 'Password is required'});
    });

    async login() {
        await submit(this.loginForm, async () => {
            try {
                await this.auth.login(this.model().email, this.model().password);
            } catch (error) {
                console.error('[LoginComponent] login failed', error);
                if (error instanceof HttpErrorResponse && error.status === 403) {
                    this.messages.showErrors('Invalid email or password. Please try again.');
                }
                return;
            }
            const {returnUrl = '/courses'} = this.router.lastSuccessfulNavigation()?.extras?.state ?? {};
            await this.router.navigateByUrl(returnUrl, {replaceUrl: true});
        });
    }
}
