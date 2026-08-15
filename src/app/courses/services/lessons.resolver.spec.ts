import {beforeEach, describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {ActivatedRouteSnapshot, RouterStateSnapshot, convertToParamMap} from '@angular/router';
import {lessonsResolver} from './lessons.resolver';
import {LessonSummary} from '../model/lesson-summary';

const lessons: LessonSummary[] = [
    {id: 1, description: 'Introduction', duration: '2:20', seqNo: 1, courseId: 1},
];

describe('lessonsResolver', () => {

    let http: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });
        http = TestBed.inject(HttpTestingController);
    });

    it('should resolve the lessons of the course in the route', async () => {
        const route = {
            paramMap: convertToParamMap({courseUrl: 'angular-router'}),
        } as ActivatedRouteSnapshot;

        const result = TestBed.runInInjectionContext(() =>
            lessonsResolver(route, {} as RouterStateSnapshot)
        );

        const req = http.expectOne(
            r => r.url === '/api/lessons' && r.params.get('courseUrl') === 'angular-router'
        );
        expect(req.request.method).toBe('GET');
        expect(req.request.params.get('pageSize')).toBe('10000');
        req.flush({payload: lessons});

        await expect(result).resolves.toEqual(lessons);
        http.verify();
    });
});
