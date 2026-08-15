import {describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {Route, UrlSegment} from '@angular/router';
import {canMatchAuth} from './can-load-auth.guard';

describe('canMatchAuth', () => {

    it('should allow the lazy loaded route to be matched', () => {
        TestBed.configureTestingModule({});
        const route: Route = {path: 'courses'};
        const segments: UrlSegment[] = [new UrlSegment('courses', {})];

        const result = TestBed.runInInjectionContext(() => canMatchAuth(route, segments));

        expect(result).toBe(true);
    });
});
