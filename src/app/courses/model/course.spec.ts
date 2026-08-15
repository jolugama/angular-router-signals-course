import {describe, expect, it} from 'vitest';
import {Course, sortCoursesBySeqNo} from './course';

function course(seqNo: number): Course {
    return {seqNo} as Course;
}

describe('sortCoursesBySeqNo', () => {

    it('should return a negative number when the first course comes first', () => {
        expect(sortCoursesBySeqNo(course(1), course(2))).toBeLessThan(0);
    });

    it('should return a positive number when the first course comes last', () => {
        expect(sortCoursesBySeqNo(course(5), course(2))).toBeGreaterThan(0);
    });

    it('should return zero for courses with the same seqNo', () => {
        expect(sortCoursesBySeqNo(course(3), course(3))).toBe(0);
    });

    it('should sort a list of courses by seqNo', () => {
        const courses = [course(3), course(1), course(2)];
        expect(courses.sort(sortCoursesBySeqNo).map(c => c.seqNo)).toEqual([1, 2, 3]);
    });
});
