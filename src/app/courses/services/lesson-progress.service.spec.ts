import {beforeEach, describe, expect, it} from 'vitest';
import {ApplicationRef} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {LessonProgressService} from './lesson-progress.service';

describe('LessonProgressService', () => {

    let service: LessonProgressService;
    let http: HttpTestingController;

    async function stable() {
        TestBed.tick();
        await TestBed.inject(ApplicationRef).whenStable();
    }

    async function initialize(visited: number[]) {
        service.initialize('angular-router');
        TestBed.tick();
        http.expectOne('/api/progress/angular-router').flush(visited);
        await stable();
    }

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                LessonProgressService,
            ],
        });
        service = TestBed.inject(LessonProgressService);
        http = TestBed.inject(HttpTestingController);
    });

    it('should not load any progress before being initialized', async () => {
        await stable();

        expect(service.visited().size).toBe(0);
        expect(service.visitedCount()).toBe(0);
        http.verify();
    });

    it('should load the progress of the course it is initialized with', async () => {
        await initialize([1, 2]);

        expect(service.visitedCount()).toBe(2);
        expect(service.isVisited(1)).toBe(true);
        expect(service.isVisited(3)).toBe(false);
        http.verify();
    });

    it('should mark a lesson as visited', async () => {
        await initialize([1]);

        const marked = service.markVisited(2);

        const req = http.expectOne('/api/progress/angular-router');
        expect(req.request.method).toBe('PUT');
        expect(req.request.body).toEqual({visited: [1, 2]});
        req.flush({});
        await marked;

        await initialize([1, 2]);
        expect(service.isVisited(2)).toBe(true);
    });

    it('should not save a lesson that was already visited', async () => {
        await initialize([1]);

        await service.markVisited(1);

        http.verify();
    });

    it('should remove a visited lesson when toggled', async () => {
        await initialize([1, 2]);

        const toggled = service.toggleVisited(2);

        const req = http.expectOne('/api/progress/angular-router');
        expect(req.request.body).toEqual({visited: [1]});
        req.flush({});
        await toggled;

        await initialize([1]);
        expect(service.isVisited(2)).toBe(false);
    });

    it('should add a lesson that was not visited when toggled', async () => {
        await initialize([1]);

        const toggled = service.toggleVisited(3);

        const req = http.expectOne('/api/progress/angular-router');
        expect(req.request.body).toEqual({visited: [1, 3]});
        req.flush({});
        await toggled;

        await initialize([1, 3]);
        expect(service.isVisited(3)).toBe(true);
    });
});
