


import {Request, Response} from 'express';
import {COURSES, LESSONS} from "./db-data";
import {setTimeout} from "timers";



export function searchLessons(req: Request, res: Response) {

    const queryParams:any = req.query;

    const courseUrl = typeof queryParams.courseUrl === 'string' ? queryParams.courseUrl : '',
          filter = typeof queryParams.filter === 'string' ? queryParams.filter : '',
          sortOrder = queryParams.sortOrder === 'desc' ? 'desc' : 'asc',
          pageNumber = Math.max(parseInt(queryParams.pageNumber) || 0, 0),
          pageSize = Math.min(Math.max(parseInt(queryParams.pageSize) || 3, 1), 100);

  const courses:any = Object.values(COURSES);

  const course = courses.find(course => course.url == courseUrl);

  let lessons;

    if (courseUrl) {
      if (!course) {
        res.status(404).json({message: 'Course not found.'});
        return;
      }
     lessons = Object.values(LESSONS).filter(lesson => lesson.courseId == course.id).sort((l1, l2) => l1.id - l2.id);
    }
    else {
        lessons = Object.values(LESSONS);
    }

    if (filter) {
       const searchTerm = filter.trim().toLowerCase();
       lessons = lessons.filter(lesson => lesson.description.trim().toLowerCase().includes(searchTerm));
    }

    if (sortOrder == "desc") {
        lessons = lessons.reverse();
    }

    const initialPos = pageNumber * pageSize;

    const lessonsPage = lessons.slice(initialPos, initialPos + pageSize)
      .map(lesson => {
      const newLesson = {...lesson};
      delete newLesson.videoId;
      return newLesson;
    });

    setTimeout(() => {
        res.status(200).json({payload: lessonsPage});
    }, 600);


}
