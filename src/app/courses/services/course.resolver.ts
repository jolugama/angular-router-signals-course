import {inject} from '@angular/core';
import {RedirectCommand, ResolveFn, Router} from '@angular/router';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';
import {Course} from '../model/course';

export const courseResolver: ResolveFn<Course> = async (route, state) => {
  const router = inject(Router);
  let course = router.currentNavigation()?.extras?.info?.['course'] as Course;
  if (course) {
    console.log('[courseResolver] Course loaded from navigation extras info:', course);
    return course;
  }
  const courseUrl = route.paramMap.get('courseUrl');
  console.log('No course in navigation extras state, fetching from API for courseUrl:', courseUrl);
  const http = inject(HttpClient);
  const redirectToNotFound = () => new RedirectCommand(router.parseUrl('not-found'), {
    browserUrl: state.url
  });
  try {
    course = await firstValueFrom(http.get<Course>(`/api/courses/${courseUrl}`));
  } catch (error) {
    if (error instanceof HttpErrorResponse && error.status === 404) {
      return redirectToNotFound();
    }
    // any other failure must fail the navigation instead of being swallowed
    throw error;
  }
  if (course) {
    return course;
  }
  return redirectToNotFound();
};
