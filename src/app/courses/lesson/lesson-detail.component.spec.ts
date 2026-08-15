import {beforeEach, describe, expect, it, vi} from 'vitest';
import {signal} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {ActivatedRoute, ROUTER_OUTLET_DATA, Router} from '@angular/router';
import {Title} from '@angular/platform-browser';
import {LessonDetailComponent} from './lesson-detail.component';
import {LessonProgressService} from '../services/lesson-progress.service';
import {CaptionsConfig} from '../course/course.component';
import {LessonDetail} from '../model/lesson-detail';

const lesson = {
    id: 1,
    seqNo: 2,
    description: 'Route params',
    duration: '5:10',
    courseId: 1,
    videoId: 'abc',
    first: false,
    last: false,
} as LessonDetail;

describe('LessonDetailComponent', () => {

    let fixture: ComponentFixture<LessonDetailComponent>;
    let markVisited: ReturnType<typeof vi.fn>;
    let navigate: ReturnType<typeof vi.fn>;
    let captionsConfig: ReturnType<typeof signal<CaptionsConfig>>;
    const route = {parent: null};

    beforeEach(() => {
        markVisited = vi.fn(() => Promise.resolve());
        navigate = vi.fn(() => Promise.resolve(true));
        captionsConfig = signal<CaptionsConfig>({captionsEnabled: false});
        TestBed.configureTestingModule({
            imports: [LessonDetailComponent],
            providers: [
                {provide: LessonProgressService, useValue: {markVisited}},
                {provide: ROUTER_OUTLET_DATA, useValue: captionsConfig},
                {provide: ActivatedRoute, useValue: route},
                {provide: Router, useValue: {navigate, createUrlTree: () => ({}), serializeUrl: () => ''}},
            ],
        });
        fixture = TestBed.createComponent(LessonDetailComponent);
    });

    it('should not display anything without a lesson', () => {
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.lesson-detail')).toBeNull();
    });

    it('should display the lesson and set the page title', () => {
        fixture.componentRef.setInput('lesson', lesson);
        fixture.detectChanges();

        expect(fixture.nativeElement.textContent).toContain('Lesson 2');
        expect(fixture.nativeElement.textContent).toContain('Route params');
        expect(TestBed.inject(Title).getTitle()).toBe('Route params');
    });

    it('should mark the lesson as visited', () => {
        fixture.componentRef.setInput('lesson', lesson);
        fixture.detectChanges();

        expect(markVisited).toHaveBeenCalledWith(2);
    });

    it('should display the captions badge only when captions are enabled', () => {
        fixture.componentRef.setInput('lesson', lesson);
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.cc-badge')).toBeNull();

        captionsConfig.set({captionsEnabled: true});
        fixture.detectChanges();

        expect(fixture.nativeElement.querySelector('.cc-badge')).not.toBeNull();
    });

    it('should reload the lesson by renavigating to the current route', async () => {
        fixture.componentRef.setInput('lesson', lesson);
        fixture.detectChanges();

        await fixture.componentInstance.reloadLesson();

        expect(navigate).toHaveBeenCalledWith(['.'], {relativeTo: route});
    });
});
