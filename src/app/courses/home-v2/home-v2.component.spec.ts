import {beforeEach, describe, expect, it} from 'vitest';
import {ApplicationRef} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {HomeV2Component} from './home-v2.component';
import {Course} from '../model/course';

const courses = [
    {id: '2', url: 'angular-forms', description: 'Angular Forms', seqNo: 2},
    {id: '1', url: 'angular-router', description: 'Angular Router', seqNo: 1},
] as Course[];

describe('HomeV2Component', () => {

    let fixture: ComponentFixture<HomeV2Component>;
    let http: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HomeV2Component],
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });
        fixture = TestBed.createComponent(HomeV2Component);
        http = TestBed.inject(HttpTestingController);
    });

    it('should start without courses', () => {
        fixture.detectChanges();
        expect(fixture.componentInstance.courses()).toEqual([]);
    });

    it('should display the courses sorted by seqNo', async () => {
        fixture.detectChanges();

        http.expectOne('/api/courses').flush({payload: courses});
        await TestBed.inject(ApplicationRef).whenStable();
        fixture.detectChanges();

        expect(fixture.componentInstance.courses().map(c => c.seqNo)).toEqual([1, 2]);
        expect(fixture.nativeElement.textContent).toContain('Angular Router');
        http.verify();
    });
});
