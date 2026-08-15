import {Request, Response} from 'express';
import {COURSES} from "./db-data";
import {setTimeout} from 'timers';


export function saveCourse(req: Request, res: Response) {

/*
  console.log("ERROR saving course!");
  res.sendStatus(500);
  return;
*/


    const id = req.params["id"],
        changes = req.body;

    if (!COURSES[id]) {
        res.status(404).json({message: `Course not found: ${id}`});
        return;
    }

    if (!changes || typeof changes !== 'object' || Array.isArray(changes)) {
        res.status(400).json({message: 'The request body must contain the course changes'});
        return;
    }

    console.log("Saving course changes", id, JSON.stringify(changes));

    const newCourse = {
      ...COURSES[id],
      ...changes
    };

    COURSES[id] = newCourse;

    console.log("new course version", newCourse);

    setTimeout(() => {

        res.status(200).json(COURSES[id]);

    }, 2000);



}
