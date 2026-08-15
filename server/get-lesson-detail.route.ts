import {Request, Response} from "express";
import {findLessonsByCourseUrl, sendDelayed} from "./route-utils";



export function findLessonDetail(req: Request, res: Response) {

  const courseUrl = req.query["courseUrl"] as string,
        lessonSeqNo = parseInt(req.query['lessonSeqNo'] as string);

  const lessons = findLessonsByCourseUrl(courseUrl);

  const lessonIndex = lessons.findIndex(lesson => lesson.seqNo == lessonSeqNo);

  const lesson = lessons[lessonIndex];

  lesson['first'] = (lessonIndex == 0);
  lesson['last'] = (lessonIndex == lessons.length - 1);

  sendDelayed(res, lesson, 600);

}
