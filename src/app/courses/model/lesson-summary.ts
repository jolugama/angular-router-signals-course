import {PayloadResponse} from '../../shared/utils/http';

export type LessonSummary = {
    id: number;
    description: string;
    duration: string;
    seqNo: number;
    courseId: number;
}

export type LessonsResponse = PayloadResponse<LessonSummary>;
