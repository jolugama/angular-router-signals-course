import {describe, expect, it} from 'vitest';
import {Route} from '@angular/router';
import {coursesRoutes} from './courses.routes';
import {courseResolver} from './services/course.resolver';
import {lessonsResolver} from './services/lessons.resolver';
import {lessonDetailResolver} from './services/lesson-detail.resolver';
import {authGuard, authGuardChild} from '../services/auth.guard';
import {confirmExitGuard} from '../services/confirm-exit.guard';

function routeByPath(routes: Route[], path: string): Route {
    const route = routes.find(r => r.path === path);
    expect(route, `route ${path} not found`).toBeDefined();
    return route;
}

async function loadedComponentName(route: Route) {
    const loaded = await (route.loadComponent as () => Promise<unknown>)();
    return (loaded as {name: string}).name;
}

const homeRoutes = coursesRoutes.filter(r => r.path === '');
const courseRoute = routeByPath(coursesRoutes, ':courseUrl');

describe('courses routes', () => {

    it('should guard the new home page behind a feature flag', async () => {
        const [homeV2, home] = homeRoutes;

        expect(homeV2.canMatch).toHaveLength(1);
        expect(await loadedComponentName(homeV2)).toBe('HomeV2Component');

        expect(home.canMatch).toBeUndefined();
        expect(await loadedComponentName(home)).toBe('HomeComponent');
    });

    it('should resolve the course and confirm exit on the course edit page', async () => {
        const route = routeByPath(coursesRoutes, 'edit-course/:courseUrl');

        expect(route.resolve).toEqual({course: courseResolver});
        expect(route.canActivate).toEqual([authGuard]);
        expect(route.canDeactivate).toEqual([confirmExitGuard]);
        expect(await loadedComponentName(route)).toBe('CourseEditComponent');
    });

    it('should guard the course page and its children', async () => {
        expect(courseRoute.resolve).toEqual({course: courseResolver});
        expect(courseRoute.canActivate).toEqual([authGuard]);
        expect(courseRoute.canActivateChild).toEqual([authGuardChild]);
        expect(await loadedComponentName(courseRoute)).toBe('CourseComponent');
    });

    it('should resolve the lessons of the course page', async () => {
        const route = routeByPath(courseRoute.children, '');

        expect(route.resolve).toEqual({lessons: lessonsResolver});
        expect(await loadedComponentName(route)).toBe('LessonsListComponent');
    });

    it('should always rerun the resolvers of the lesson detail page', async () => {
        const route = routeByPath(courseRoute.children, 'lessons/:lessonSeqNo');

        expect(route.runGuardsAndResolvers).toBe('always');
        expect(route.resolve).toEqual({lesson: lessonDetailResolver});
        expect(await loadedComponentName(route)).toBe('LessonDetailComponent');
    });
});
