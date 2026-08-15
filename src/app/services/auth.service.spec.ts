import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {Router} from '@angular/router';
import {AuthService} from './auth.service';
import {User} from '../model/user';

const AUTH_DATA = 'auth_data';

const user: User = {id: '1', email: 'test@angular.io', pictureUrl: ''};

describe('AuthService', () => {

    let http: HttpTestingController;
    let router: Router;

    function setup() {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                {provide: Router, useValue: {navigateByUrl: vi.fn()}},
            ],
        });
        http = TestBed.inject(HttpTestingController);
        router = TestBed.inject(Router);
        return TestBed.inject(AuthService);
    }

    beforeEach(() => localStorage.clear());

    afterEach(() => localStorage.clear());

    it('should start logged out when there is no stored user', () => {
        const auth = setup();
        expect(auth.user()).toBeNull();
        expect(auth.isLoggedIn()).toBe(false);
        expect(auth.isLoggedOut()).toBe(true);
    });

    it('should restore the user stored in local storage', () => {
        localStorage.setItem(AUTH_DATA, JSON.stringify(user));
        const auth = setup();
        expect(auth.user()).toEqual(user);
        expect(auth.isLoggedIn()).toBe(true);
        expect(auth.isLoggedOut()).toBe(false);
    });

    it('should login the user and store it in local storage', async () => {
        const auth = setup();

        const login = auth.login('test@angular.io', 'test');

        const req = http.expectOne('/api/login');
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({email: 'test@angular.io', password: 'test'});
        req.flush(user);

        await login;

        expect(auth.user()).toEqual(user);
        expect(auth.isLoggedIn()).toBe(true);
        expect(JSON.parse(localStorage.getItem(AUTH_DATA))).toEqual(user);
        http.verify();
    });

    it('should logout the user and redirect to the login page', async () => {
        localStorage.setItem(AUTH_DATA, JSON.stringify(user));
        const auth = setup();

        await auth.logout();

        expect(auth.user()).toBeNull();
        expect(auth.isLoggedOut()).toBe(true);
        expect(localStorage.getItem(AUTH_DATA)).toBeNull();
        expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
    });
});
