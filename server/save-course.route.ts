import {Request, Response} from 'express';
import {COURSES} from "./db-data";
import {setTimeout} from 'timers';

const EDITABLE_FIELDS = ['description', 'longDescription', 'category'] as const;

export function saveCourse(req: Request, res: Response) {

/*
  console.log("ERROR saving course!");
  res.sendStatus(500);
  return;
*/

    const id = req.params["id"];

    if (!/^\d+$/.test(id) || !COURSES[Number(id)]) {
        res.status(404).json({message: 'Course not found.'});
        return;
    }

    const body = req.body;

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        res.status(400).json({message: 'Invalid course payload.'});
        return;
    }

    const changes: Record<string, string> = {};

    for (const field of EDITABLE_FIELDS) {
        const value = body[field];
        if (value === undefined) {
            continue;
        }
        if (typeof value !== 'string' || value.length > 1000) {
            res.status(400).json({message: `Invalid value for ${field}.`});
            return;
        }
        changes[field] = value;
    }

    const courseId = Number(id);

    console.log("Saving course changes", courseId, Object.keys(changes));

    const newCourse = {
      ...COURSES[courseId],
      ...changes
    };

    COURSES[courseId] = newCourse;

    setTimeout(() => {

        res.status(200).json(COURSES[courseId]);

    }, 2000);

}
