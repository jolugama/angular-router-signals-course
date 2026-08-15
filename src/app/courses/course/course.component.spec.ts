import {beforeEach, describe, expect, it, vi} from 'vitest';
import {signal} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {provideRouter} from '@angular/router';
import {Title} from '@angular/platform-browser';
import {CourseComponent} from './course.component';
import {LessonProgressService} from '../services/lesson-progress.service';
import {Course} from '../model/course';

const course = {
    id: '1',
    url: 'angular-router',
    description: 'Angular Router',
    iconUrl: 'router.png',
    lessonsCount: 10,
} as Course;

describe('CourseComponent', () => {

    let fixture: ComponentFixture<CourseComponent>;
    let initialize: ReturnType<typeof vi.fn>;
    let visitedCount: ReturnType<typeof signal<number>>;

    beforeEach(() => {
        initialize = vi.fn();
        visitedCount = signal(3);
        TestBed.configureTestingModule({
            imports: [CourseComponent],
            providers: [provideRouter([])],
        });
        TestBed.overrideComponent(CourseComponent, {
            set: {
                providers: [
                    {provide: LessonProgressService, useValue: {initialize, visitedCount}},
                ],
            },
        });
        fixture = TestBed.createComponent(CourseComponent);
        fixture.componentRef.setInput('course', course);
        fixture.detectChanges();
    });

    it('should display the course and set the page title', () => {
        expect(fixture.nativeElement.textContent).toContain('Angular Router');
        expect(TestBed.inject(Title).getTitle()).toBe('Angular Router');
    });

    it('should initialize the lesson progress of the course', () => {
        expect(initialize).toHaveBeenCalledWith('angular-router');
    });

    it('should display the progress of the course as a percentage', () => {
        expect(fixture.nativeElement.querySelector('.course-progress-fill').style.width)
            .toBe('30%');

        visitedCount.set(5);
        fixture.detectChanges();

        expect(fixture.nativeElement.querySelector('.course-progress-fill').style.width)
            .toBe('50%');
    });

    it('should not display a coupon code by default', () => {
        expect(fixture.nativeElement.querySelector('.coupon-badge')).toBeNull();

        fixture.componentRef.setInput('couponCode', 'ANGULAR10');
        fixture.detectChanges();

        expect(fixture.nativeElement.querySelector('.coupon-badge').textContent)
            .toContain('ANGULAR10');
    });

    it('should toggle the captions', () => {
        const toggle: HTMLButtonElement = fixture.nativeElement.querySelector('.captions-toggle');
        expect(toggle.textContent).toContain('Captions Off');

        toggle.click();
        fixture.detectChanges();

        expect(toggle.textContent).toContain('Captions On');
        expect(toggle.classList.contains('active')).toBe(true);
    });
});
