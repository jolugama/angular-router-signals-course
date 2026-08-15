import {describe, expect, it} from 'vitest';
import {Route} from '@angular/router';
import {routes} from './app.routes';
import {loginMatcher} from './services/login.matcher';

function routeByPath(path: string): Route {
    const route = routes.find(r => r.path === path);
    expect(route, `route ${path} not found`).toBeDefined();
    return route;
}

async function loadedComponentName(route: Route) {
    const loaded = await (route.loadComponent as () => Promise<unknown>)();
    return (loaded as {name: string}).name;
}

describe('app routes', () => {

    it('should redirect the empty path to the courses page', () => {
        const route = routeByPath('');
        expect(route.redirectTo).toBe('/courses');
        expect(route.pathMatch).toBe('full');
    });

    it('should match the login page with the login matcher', () => {
        const route = routes.find(r => r.matcher === loginMatcher);
        expect(route).toBeDefined();
        expect(route.data).toEqual({preload: true});
    });

    it('should preload the about page', () => {
        expect(routeByPath('about').data).toEqual({preload: true});
    });

    it('should redirect the legacy course page url to the courses page', () => {
        const redirectTo = routeByPath('course-page/:courseUrl').redirectTo as
            (redirect: {params: Record<string, string>}) => string;

        expect(redirectTo({params: {courseUrl: 'angular-router'}})).toBe('/courses/angular-router');
    });

    it('should lazy load the courses routes', async () => {
        const loadChildren = routeByPath('courses').loadChildren as () => Promise<unknown>;
        const children = await loadChildren();
        expect(Array.isArray(children)).toBe(true);
    });

    it('should display the chat page in the chat outlet', () => {
        expect(routeByPath('helpdesk-chat').outlet).toBe('chat');
    });

    it('should fail to resolve the fail route', () => {
        const {x} = routeByPath('fail').resolve as {x: () => never};
        expect(() => x()).toThrowError('resolver failed!');
    });

    it('should lazy load the page not found component as fallback', async () => {
        expect(await loadedComponentName(routeByPath('**'))).toBe('PageNotFoundComponent');
    });

    it('should lazy load the login and about components', async () => {
        const login = routes.find(r => r.matcher === loginMatcher);
        expect(await loadedComponentName(login)).toBe('LoginComponent');
        expect(await loadedComponentName(routeByPath('about'))).toBe('AboutComponent');
    });
});
