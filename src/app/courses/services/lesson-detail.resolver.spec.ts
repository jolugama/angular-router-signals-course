import {beforeEach, describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {ActivatedRouteSnapshot, RouterStateSnapshot, convertToParamMap} from '@angular/router';
import {firstValueFrom, Observable} from 'rxjs';
import {lessonDetailResolver} from './lesson-detail.resolver';
import {LessonDetail} from '../model/lesson-detail';

const lessonDetail = {id: 1, seqNo: 1, description: 'Introduction'} as LessonDetail;

describe('lessonDetailResolver', () => {

    let http: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });
        http = TestBed.inject(HttpTestingController);
    });

    it('should resolve the lesson detail using the route params', async () => {
        const route = {
            paramMap: convertToParamMap({courseUrl: 'angular-router', lessonSeqNo: '1'}),
        } as ActivatedRouteSnapshot;

        const result = TestBed.runInInjectionContext(() =>
            lessonDetailResolver(route, {} as RouterStateSnapshot)
        ) as Observable<LessonDetail>;

        const detail = firstValueFrom(result);

        const req = http.expectOne(r => r.url === '/api/lesson-details');
        expect(req.request.params.get('courseUrl')).toBe('angular-router');
        expect(req.request.params.get('lessonSeqNo')).toBe('1');
        req.flush(lessonDetail);

        await expect(detail).resolves.toEqual(lessonDetail);
        http.verify();
    });
});
