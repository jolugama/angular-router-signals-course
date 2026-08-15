import {beforeEach, describe, expect, it} from 'vitest';
import {SecurityContext} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {DomSanitizer} from '@angular/platform-browser';
import {SafeUrlPipe} from './safe-url.pipe';

describe('SafeUrlPipe', () => {

    let pipe: SafeUrlPipe;
    let sanitizer: DomSanitizer;

    beforeEach(() => {
        TestBed.configureTestingModule({providers: [SafeUrlPipe]});
        pipe = TestBed.inject(SafeUrlPipe);
        sanitizer = TestBed.inject(DomSanitizer);
    });

    it('should trust the given resource url', () => {
        const url = 'https://www.youtube.com/embed/abc123';

        const safeUrl = pipe.transform(url);

        expect(sanitizer.sanitize(SecurityContext.RESOURCE_URL, safeUrl)).toBe(url);
    });
});
