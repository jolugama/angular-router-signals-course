import {Request, Response} from "express";
import {COURSES, LESSONS} from "./db-data";



export function findLessonDetail(req: Request, res: Response) {

  const courseUrl = req.query["courseUrl"],
        lessonSeqNo = parseInt(req.query['lessonSeqNo'] as string);

  if (!courseUrl || isNaN(lessonSeqNo)) {
    res.status(400).json({message: 'The courseUrl and lessonSeqNo query params are required'});
    return;
  }

  const courses:any = Object.values(COURSES);

  const course = courses.find(course => course.url == courseUrl);

  if (!course) {
    res.status(404).json({message: `Course not found: ${courseUrl}`});
    return;
  }

  const lessons = Object.values(LESSONS).filter(lesson => lesson.courseId == course.id);

  const lessonIndex = lessons.findIndex(lesson => lesson.seqNo == lessonSeqNo);

  if (lessonIndex < 0) {
    res.status(404).json({message: `Lesson ${lessonSeqNo} not found in course ${courseUrl}`});
    return;
  }

  const lesson = lessons[lessonIndex];

  lesson['first'] = (lessonIndex == 0);
  lesson['last'] = (lessonIndex == lessons.length - 1);

  setTimeout(() =>  res.status(200).json(lesson), 600);

}
