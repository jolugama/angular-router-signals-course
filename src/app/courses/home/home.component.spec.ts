import {beforeEach, describe, expect, it} from 'vitest';
import {ApplicationRef} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {provideRouter} from '@angular/router';
import {HomeComponent} from './home.component';
import {Course} from '../model/course';

const courses = [
    {id: '2', url: 'angular-forms', description: 'Angular Forms', seqNo: 2},
    {id: '1', url: 'angular-router', description: 'Angular Router', seqNo: 1},
] as Course[];

describe('HomeComponent', () => {

    let fixture: ComponentFixture<HomeComponent>;
    let http: HttpTestingController;

    async function flushCourses(payload: Course[]) {
        http.expectOne('/api/courses').flush({payload});
        await TestBed.inject(ApplicationRef).whenStable();
        fixture.detectChanges();
    }

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HomeComponent],
            providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
        });
        fixture = TestBed.createComponent(HomeComponent);
        http = TestBed.inject(HttpTestingController);
    });

    it('should sort the loaded courses by seqNo', async () => {
        fixture.detectChanges();

        await flushCourses(courses);

        expect(fixture.componentInstance.courses().map(c => c.seqNo)).toEqual([1, 2]);
        http.verify();
    });

    it('should reload the courses on demand', async () => {
        fixture.detectChanges();
        await flushCourses([courses[1]]);

        fixture.componentInstance.reloadCourses();
        fixture.detectChanges();
        await flushCourses(courses);

        expect(fixture.componentInstance.courses().length).toBe(2);
        http.verify();
    });
});
