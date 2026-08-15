import {describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {
    ActivatedRouteSnapshot,
    RedirectCommand,
    Router,
    RouterStateSnapshot,
    provideRouter,
} from '@angular/router';
import {authGuard, authGuardChild} from './auth.guard';
import {AuthService} from './auth.service';

function setup(isLoggedIn: boolean) {
    TestBed.configureTestingModule({
        providers: [
            provideRouter([]),
            {provide: AuthService, useValue: {isLoggedIn: () => isLoggedIn}},
        ],
    });
}

const state = {url: '/courses/angular-router'} as RouterStateSnapshot;
const route = {} as ActivatedRouteSnapshot;

describe('authGuard', () => {

    it('should allow access when the user is logged in', () => {
        setup(true);
        const result = TestBed.runInInjectionContext(() => authGuard(route, state));
        expect(result).toBe(true);
    });

    it('should redirect to the login page when the user is logged out', () => {
        setup(false);
        const router = TestBed.inject(Router);

        const result = TestBed.runInInjectionContext(() => authGuard(route, state));

        expect(result).toBeInstanceOf(RedirectCommand);
        const redirect = result as RedirectCommand;
        expect(redirect.redirectTo.toString()).toBe(router.parseUrl('/login').toString());
        expect(redirect.navigationBehaviorOptions?.state).toEqual({returnUrl: state.url});
    });
});

describe('authGuardChild', () => {

    it('should allow access to child routes when the user is logged in', () => {
        setup(true);
        const result = TestBed.runInInjectionContext(() => authGuardChild(route, state));
        expect(result).toBe(true);
    });

    it('should redirect child routes to the login page when the user is logged out', () => {
        setup(false);
        const result = TestBed.runInInjectionContext(() => authGuardChild(route, state));
        expect(result).toBeInstanceOf(RedirectCommand);
    });
});
