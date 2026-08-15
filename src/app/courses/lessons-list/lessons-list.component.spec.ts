import {beforeEach, describe, expect, it} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {provideRouter} from '@angular/router';
import {LessonsListComponent} from './lessons-list.component';
import {LessonProgressService} from '../services/lesson-progress.service';
import {LessonSummary} from '../model/lesson-summary';

const lessons: LessonSummary[] = [
    {id: 1, description: 'Introduction', duration: '2:20', seqNo: 1, courseId: 1},
    {id: 2, description: 'Route params', duration: '5:10', seqNo: 2, courseId: 1},
];

describe('LessonsListComponent', () => {

    let fixture: ComponentFixture<LessonsListComponent>;

    function rows() {
        return Array.from(
            fixture.nativeElement.querySelectorAll('.lesson-row') as NodeListOf<HTMLElement>
        );
    }

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [LessonsListComponent],
            providers: [
                provideRouter([]),
                {
                    provide: LessonProgressService,
                    useValue: {isVisited: (seqNo: number) => seqNo === 1},
                },
            ],
        });
        fixture = TestBed.createComponent(LessonsListComponent);
    });

    it('should not display a table when there are no lessons', () => {
        fixture.detectChanges();
        expect(rows()).toHaveLength(0);
    });

    it('should display one row per lesson', () => {
        fixture.componentRef.setInput('lessons', lessons);
        fixture.detectChanges();

        expect(rows()).toHaveLength(2);
        expect(rows()[0].textContent).toContain('Introduction');
        expect(rows()[1].textContent).toContain('5:10');
    });

    it('should mark the visited lessons as done', () => {
        fixture.componentRef.setInput('lessons', lessons);
        fixture.detectChanges();

        expect(rows()[0].classList.contains('is-done')).toBe(true);
        expect(rows()[1].classList.contains('is-done')).toBe(false);
    });
});
