import {beforeEach, describe, expect, it, vi} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {CourseEditComponent} from './course-edit.component';
import {CoursesService} from '../services/courses.service';
import {Course} from '../model/course';

const course = {
    id: '1',
    url: 'angular-router',
    description: 'Angular Router',
    longDescription: 'In depth',
    category: 'BEGINNER',
} as Course;

describe('CourseEditComponent', () => {

    let fixture: ComponentFixture<CourseEditComponent>;
    let saveCourse: ReturnType<typeof vi.fn>;
    let navigate: ReturnType<typeof vi.fn>;

    function descriptionInput(): HTMLInputElement {
        return fixture.nativeElement.querySelector('#desc');
    }

    beforeEach(() => {
        saveCourse = vi.fn(() => Promise.resolve());
        navigate = vi.fn(() => Promise.resolve(true));
        TestBed.configureTestingModule({
            imports: [CourseEditComponent],
            providers: [
                {provide: CoursesService, useValue: {saveCourse}},
                {provide: Router, useValue: {navigate}},
            ],
        });
        fixture = TestBed.createComponent(CourseEditComponent);
        fixture.componentRef.setInput('course', course);
        fixture.detectChanges();
    });

    it('should initialize the form with the course being edited', () => {
        expect(descriptionInput().value).toBe('Angular Router');
        expect(fixture.nativeElement.textContent).toContain('Angular Router');
    });

    it('should not have unsaved changes initially', () => {
        expect(fixture.componentInstance.hasUnsavedChanges()).toBe(false);
    });

    it('should have unsaved changes once a field is edited', () => {
        descriptionInput().value = 'Angular Router In Depth';
        descriptionInput().dispatchEvent(new Event('input'));
        fixture.detectChanges();

        expect(fixture.componentInstance.hasUnsavedChanges()).toBe(true);
    });

    it('should save the edited course', async () => {
        descriptionInput().value = 'Angular Router In Depth';
        descriptionInput().dispatchEvent(new Event('input'));
        fixture.detectChanges();

        fixture.componentInstance.save();
        await fixture.whenStable();

        expect(saveCourse).toHaveBeenCalledWith('1', {
            description: 'Angular Router In Depth',
            category: 'BEGINNER',
            longDescription: 'In depth',
        });
    });

    it('should not save an invalid course', async () => {
        descriptionInput().value = '';
        descriptionInput().dispatchEvent(new Event('input'));
        fixture.detectChanges();

        fixture.componentInstance.save();
        await fixture.whenStable();

        expect(saveCourse).not.toHaveBeenCalled();
    });

    it('should skip the exit confirmation when cancelling', async () => {
        await fixture.componentInstance.cancel();

        expect(navigate).toHaveBeenCalledWith(['/courses'], {info: {skipConfirm: true}});
    });
});
