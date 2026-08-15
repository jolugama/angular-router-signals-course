


import {Request, Response} from 'express';
import {LESSONS} from "./db-data";
import {findLessonsByCourseUrl, sendDelayed} from "./route-utils";



export function searchLessons(req: Request, res: Response) {

    const queryParams:any = req.query;

    const courseUrl = queryParams.courseUrl,
          filter = queryParams.filter || '',
          sortOrder = queryParams.sortOrder || 'asc',
          pageNumber = parseInt(queryParams.pageNumber) || 0,
          pageSize = parseInt(queryParams.pageSize) || 3;

  let lessons;

    if (courseUrl) {
     lessons = findLessonsByCourseUrl(courseUrl).sort((l1, l2) => l1.id - l2.id);
    }
    else {
        lessons = Object.values(LESSONS);
    }

    if (filter) {
       lessons = lessons.filter(lesson => lesson.description.trim().toLowerCase().search(filter.toLowerCase()) >= 0);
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

    sendDelayed(res, {payload: lessonsPage}, 600);


}
