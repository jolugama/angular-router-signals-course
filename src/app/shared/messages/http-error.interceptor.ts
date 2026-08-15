import {inject} from '@angular/core';
import {HttpErrorResponse, HttpInterceptorFn, HttpRequest} from '@angular/common/http';
import {catchError, throwError} from 'rxjs';
import {MessagesService} from './messages.service';

function serverMessage(error: HttpErrorResponse): string | null {
    const body = error.error;
    if (typeof body === 'string' && body.length) return body;
    if (body && typeof body === 'object' && typeof body.message === 'string') return body.message;
    return null;
}

function describeError(req: HttpRequest<unknown>, error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
        return 'An unexpected error occurred. Please try again.';
    }
    const detail = serverMessage(error);
    switch (error.status) {
        case 0:
            return 'The server is unreachable. Please check your connection and try again.';
        case 401:
        case 403:
            return detail ?? 'You are not authorized to perform this operation.';
        case 404:
            return detail ?? 'The requested data could not be found.';
        default:
            return detail ?? `Request ${req.method} ${req.url} failed with status ${error.status}.`;
    }
}

/**
 * Reports failed HTTP requests to the user and rethrows them, so that callers
 * can still react to the failure.
 */
export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
    const messages = inject(MessagesService);
    return next(req).pipe(
        catchError((error: unknown) => {
            console.error(`[http] ${req.method} ${req.urlWithParams} failed`, error);
            messages.showErrors(describeError(req, error));
            return throwError(() => error);
        })
    );
};
