import {inject} from '@angular/core';
import {RedirectCommand, ResolveFn, Router} from '@angular/router';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';
import {LessonDetail} from '../model/lesson-detail';

export const lessonDetailResolver: ResolveFn<LessonDetail> = async (route, state) => {
  const courseUrl = route.paramMap.get('courseUrl');
  const lessonSeqNo = route.paramMap.get('lessonSeqNo');
  const http = inject(HttpClient);
  const router = inject(Router);
  try {
    return await firstValueFrom(
      http.get<LessonDetail>('/api/lesson-details', {params: {courseUrl, lessonSeqNo}})
    );
  } catch (error) {
    if (error instanceof HttpErrorResponse && error.status === 404) {
      return new RedirectCommand(router.parseUrl('not-found'), {browserUrl: state.url});
    }
    throw error;
  }
};
