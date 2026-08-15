import {Request, Response} from 'express';
import {PROGRESS} from './db-data';

export function getProgress(req: Request, res: Response) {
    const courseUrl = req.params['courseUrl'];
    res.status(200).json(PROGRESS[courseUrl] ?? []);
}

export function saveProgress(req: Request, res: Response) {
    const courseUrl = req.params['courseUrl'];
    const {visited} = (req.body ?? {}) as {visited?: unknown};
    if (!Array.isArray(visited) || visited.some(seqNo => typeof seqNo !== 'number')) {
        res.status(400).json({message: 'The visited property must be an array of lesson sequence numbers'});
        return;
    }
    PROGRESS[courseUrl] = visited;
    res.status(200).json(PROGRESS[courseUrl]);
}
