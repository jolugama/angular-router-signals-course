import {beforeEach, describe, expect, it, vi} from 'vitest';
import {signal} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {provideRouter} from '@angular/router';
import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';
import {AppComponent} from './app.component';
import {AuthService} from './services/auth.service';
import {User} from './model/user';

const user: User = {id: '1', email: 'test@angular.io', pictureUrl: ''};

describe('AppComponent', () => {

    let fixture: ComponentFixture<AppComponent>;
    let logout: ReturnType<typeof vi.fn>;
    let currentUser: ReturnType<typeof signal<User | null>>;

    beforeEach(() => {
        logout = vi.fn(() => Promise.resolve());
        currentUser = signal<User | null>(null);
        TestBed.configureTestingModule({
            imports: [AppComponent],
            providers: [
                provideRouter([]),
                provideHttpClient(),
                provideHttpClientTesting(),
                {
                    provide: AuthService,
                    useValue: {
                        logout,
                        user: currentUser,
                        isLoggedIn: () => currentUser() !== null,
                        isLoggedOut: () => currentUser() === null,
                    },
                },
            ],
        });
        fixture = TestBed.createComponent(AppComponent);
        fixture.detectChanges();
    });

    it('should display the login link when logged out', () => {
        const links = Array.from(
            fixture.nativeElement.querySelectorAll('.nav-link') as NodeListOf<HTMLElement>
        ).map(link => link.textContent.trim());

        expect(links.some(link => link.includes('Courses'))).toBe(true);
        expect(links.some(link => link.includes('Login'))).toBe(true);
        expect(fixture.nativeElement.querySelector('.nav-avatar')).toBeNull();
    });

    it('should display the user actions when logged in', () => {
        currentUser.set(user);
        fixture.detectChanges();

        const links = Array.from(
            fixture.nativeElement.querySelectorAll('.nav-link') as NodeListOf<HTMLElement>
        ).map(link => link.textContent);

        expect(links.some(link => link.includes('Login'))).toBe(false);
        expect(fixture.nativeElement.querySelector('.nav-avatar')).not.toBeNull();
        expect(fixture.nativeElement.querySelector('button.btn-icon')).not.toBeNull();
    });

    it('should logout the user when the logout button is clicked', () => {
        currentUser.set(user);
        fixture.detectChanges();

        fixture.nativeElement.querySelector('button.btn-icon').click();

        expect(logout).toHaveBeenCalled();
    });
});
