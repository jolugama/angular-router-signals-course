

import {Request, Response} from 'express';
import {COURSES} from "./db-data";
import {findCourse, sendDelayed} from "./route-utils";



export function getAllCourses(req: Request, res: Response) {

/*
    console.log("ERROR loading courses!");
    res.status(500).json({message: 'error occurred.'});
    return;
*/

    sendDelayed(res, {payload: Object.values(COURSES)}, 400);

}


export function getCourseByUrl(req: Request, res: Response) {

    const ref = req.params["id"];

    sendDelayed(res, findCourse(ref), 800);

}
