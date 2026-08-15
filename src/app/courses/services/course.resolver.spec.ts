import {describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {
    ActivatedRouteSnapshot,
    RedirectCommand,
    Router,
    RouterStateSnapshot,
    convertToParamMap,
    provideRouter,
} from '@angular/router';
import {courseResolver} from './course.resolver';
import {Course} from '../model/course';

const course = {id: '1', url: 'angular-router', description: 'Angular Router'} as Course;

const route = {
    paramMap: convertToParamMap({courseUrl: 'angular-router'}),
} as ActivatedRouteSnapshot;

const state = {url: '/courses/angular-router'} as RouterStateSnapshot;

describe('courseResolver', () => {

    let http: HttpTestingController;

    function setup(info?: unknown) {
        TestBed.configureTestingModule({
            providers: [
                provideRouter([]),
                provideHttpClient(),
                provideHttpClientTesting(),
            ],
        });
        const router = TestBed.inject(Router);
        router.currentNavigation = (() => ({extras: {info}})) as Router['currentNavigation'];
        http = TestBed.inject(HttpTestingController);
        return router;
    }

    it('should use the course passed in the navigation extras', async () => {
        setup({course});

        const result = TestBed.runInInjectionContext(() => courseResolver(route, state));

        await expect(result).resolves.toEqual(course);
        http.verify();
    });

    it('should fetch the course by url when it is not in the navigation extras', async () => {
        setup();

        const result = TestBed.runInInjectionContext(() => courseResolver(route, state));

        const req = http.expectOne('/api/courses/angular-router');
        expect(req.request.method).toBe('GET');
        req.flush(course);

        await expect(result).resolves.toEqual(course);
        http.verify();
    });

    it('should redirect to the not found page when the course does not exist', async () => {
        const router = setup();

        const result = TestBed.runInInjectionContext(() => courseResolver(route, state));

        http.expectOne('/api/courses/angular-router').flush(null);

        const resolved = await result;
        expect(resolved).toBeInstanceOf(RedirectCommand);
        const redirect = resolved as RedirectCommand;
        expect(redirect.redirectTo.toString()).toBe(router.parseUrl('not-found').toString());
        expect(redirect.navigationBehaviorOptions?.browserUrl).toBe(state.url);
    });
});
