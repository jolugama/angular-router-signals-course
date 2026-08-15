import {Response} from 'express';
import {COURSES, LESSONS} from './db-data';

export function findCourse(ref: string): any {
    const courses: any[] = Object.values(COURSES);
    return /^\d+$/.test(ref)
        ? COURSES[Number(ref)]
        : courses.find(course => course.url == ref);
}

export function findLessonsByCourseUrl(courseUrl: string): any[] {
    const course = findCourse(courseUrl);
    return Object.values(LESSONS).filter(lesson => lesson.courseId == course.id);
}

export function sendDelayed(res: Response, body: unknown, delay: number) {
    setTimeout(() => res.status(200).json(body), delay);
}
