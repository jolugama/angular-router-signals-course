import {PayloadResponse} from '../../shared/utils/http';

export type CoursesResponse = PayloadResponse<Course>;

export type Course = {
    id: string;
    url: string;
    description: string;
    longDescription: string;
    seqNo: number;
    iconUrl: string;
    price: number;
    uploadedImageUrl: string;
    courseListIcon: string;
    category: string;
    lessonsCount: number;
}

export function sortCoursesBySeqNo(c1: Course, c2: Course) {
    return c1.seqNo - c2.seqNo;
}

export function sortedCoursesBySeqNo(courses: Course[] | undefined): Course[] {
    return [...(courses ?? [])].sort(sortCoursesBySeqNo);
}
