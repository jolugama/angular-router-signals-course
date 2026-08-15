import {beforeEach, describe, expect, it, vi} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {LoginComponent} from './login.component';
import {AuthService} from '../services/auth.service';

describe('LoginComponent', () => {

    let fixture: ComponentFixture<LoginComponent>;
    let login: ReturnType<typeof vi.fn>;
    let navigateByUrl: ReturnType<typeof vi.fn>;
    let lastSuccessfulNavigation: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        login = vi.fn(() => Promise.resolve());
        navigateByUrl = vi.fn(() => Promise.resolve(true));
        lastSuccessfulNavigation = vi.fn(() => null);
        TestBed.configureTestingModule({
            imports: [LoginComponent],
            providers: [
                {provide: AuthService, useValue: {login}},
                {provide: Router, useValue: {navigateByUrl, lastSuccessfulNavigation}},
            ],
        });
        fixture = TestBed.createComponent(LoginComponent);
        fixture.detectChanges();
    });

    it('should login and redirect to the courses page by default', async () => {
        await fixture.componentInstance.login();

        expect(login).toHaveBeenCalledWith('test@angular-university.io', 'test');
        expect(navigateByUrl).toHaveBeenCalledWith('/courses', {replaceUrl: true});
    });

    it('should redirect to the returnUrl of the last navigation', async () => {
        lastSuccessfulNavigation.mockReturnValue({
            extras: {state: {returnUrl: '/courses/angular-router'}},
        });

        await fixture.componentInstance.login();

        expect(navigateByUrl).toHaveBeenCalledWith('/courses/angular-router', {replaceUrl: true});
    });

    it('should not login when the form is invalid', async () => {
        fixture.componentInstance['model'].set({email: '', password: ''});
        fixture.detectChanges();

        await fixture.componentInstance.login();

        expect(login).not.toHaveBeenCalled();
        expect(navigateByUrl).not.toHaveBeenCalled();
    });
});
