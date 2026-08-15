import {beforeEach, describe, expect, it} from 'vitest';
import {ApplicationRef, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {CoursesService} from './courses.service';
import {Course} from '../model/course';
import {LessonSummary} from '../model/lesson-summary';
import {LessonDetail} from '../model/lesson-detail';

const courses = [{id: '1', url: 'angular-router', seqNo: 1}] as Course[];

const lessons: LessonSummary[] = [
    {id: 1, description: 'Introduction', duration: '2:20', seqNo: 1, courseId: 1},
];

describe('CoursesService', () => {

    let service: CoursesService;
    let http: HttpTestingController;

    async function stable() {
        TestBed.tick();
        await TestBed.inject(ApplicationRef).whenStable();
    }

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });
        service = TestBed.inject(CoursesService);
        http = TestBed.inject(HttpTestingController);
    });

    it('should load all the courses out of the response payload', async () => {
        const resource = TestBed.runInInjectionContext(() => service.allCourses());

        TestBed.tick();
        http.expectOne('/api/courses').flush({payload: courses});
        await stable();

        expect(resource.value()).toEqual(courses);
    });

    it('should load a course by url', async () => {
        const courseUrl = signal('angular-router');
        const resource = TestBed.runInInjectionContext(() => service.courseByUrl(courseUrl));

        TestBed.tick();
        http.expectOne('/api/courses/angular-router').flush(courses[0]);
        await stable();

        expect(resource.value()).toEqual(courses[0]);
    });

    it('should reload a course by url when the url changes', async () => {
        const courseUrl = signal('angular-router');
        const resource = TestBed.runInInjectionContext(() => service.courseByUrl(courseUrl));

        TestBed.tick();
        http.expectOne('/api/courses/angular-router').flush(courses[0]);
        await stable();

        const otherCourse = {id: '2', url: 'angular-forms', seqNo: 2} as Course;
        courseUrl.set('angular-forms');
        TestBed.tick();
        http.expectOne('/api/courses/angular-forms').flush(otherCourse);
        await stable();

        expect(resource.value()).toEqual(otherCourse);
    });

    it('should load the lessons summary of a course', async () => {
        const resource = TestBed.runInInjectionContext(() =>
            service.lessonsSummary(signal('angular-router'))
        );

        TestBed.tick();
        const req = http.expectOne(r => r.url === '/api/lessons');
        expect(req.request.params.get('pageSize')).toBe('10000');
        expect(req.request.params.get('courseUrl')).toBe('angular-router');
        req.flush({payload: lessons});
        await stable();

        expect(resource.value()).toEqual(lessons);
    });

    it('should load the detail of a lesson', async () => {
        const lessonDetail = {id: 1, seqNo: 1} as LessonDetail;
        const resource = TestBed.runInInjectionContext(() =>
            service.lessonDetail(signal('angular-router'), signal('1'))
        );

        TestBed.tick();
        const req = http.expectOne(r => r.url === '/api/lesson-details');
        expect(req.request.params.get('courseUrl')).toBe('angular-router');
        expect(req.request.params.get('lessonSeqNo')).toBe('1');
        req.flush(lessonDetail);
        await stable();

        expect(resource.value()).toEqual(lessonDetail);
    });

    it('should search lessons by filter', async () => {
        const resource = TestBed.runInInjectionContext(() =>
            service.searchLessons(signal('router'))
        );

        TestBed.tick();
        const req = http.expectOne(r => r.url === '/api/lessons');
        expect(req.request.params.get('filter')).toBe('router');
        expect(req.request.params.get('pageSize')).toBe('100');
        req.flush({payload: lessons});
        await stable();

        expect(resource.value()).toEqual(lessons);
    });

    it('should save the changes of a course', async () => {
        const save = service.saveCourse('1', {description: 'Updated'});

        const req = http.expectOne('/api/courses/1');
        expect(req.request.method).toBe('PUT');
        expect(req.request.body).toEqual({description: 'Updated'});
        req.flush({});

        await save;
        http.verify();
    });
});
