import {Request, Response} from 'express';
import {findCourseByUrl, PROGRESS} from './db-data';

export function getProgress(req: Request, res: Response) {
    const courseUrl = req.params['courseUrl'];

    if (!findCourseByUrl(courseUrl)) {
        res.status(404).json({message: 'Course not found.'});
        return;
    }

    res.status(200).json(PROGRESS[courseUrl] ?? []);
}

export function saveProgress(req: Request, res: Response) {
    const courseUrl = req.params['courseUrl'];

    if (!findCourseByUrl(courseUrl)) {
        res.status(404).json({message: 'Course not found.'});
        return;
    }

    const {visited} = req.body ?? {};

    const isValid = Array.isArray(visited)
        && visited.every(seqNo => Number.isInteger(seqNo) && seqNo >= 0);

    if (!isValid) {
        res.status(400).json({message: 'visited must be an array of non-negative integers.'});
        return;
    }

    PROGRESS[courseUrl] = visited;

    res.status(200).json(PROGRESS[courseUrl]);
}
