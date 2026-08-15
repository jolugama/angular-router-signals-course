import {describe, expect, it} from 'vitest';
import {UrlSegment} from '@angular/router';
import {loginMatcher} from './login.matcher';

function segments(...paths: string[]) {
    return paths.map(path => new UrlSegment(path, {}));
}

describe('loginMatcher', () => {

    it.each(['login', 'signin', 'sign-in'])('should match the %s alias', alias => {
        const url = segments(alias);
        expect(loginMatcher(url, null, null)).toEqual({consumed: url});
    });

    it('should not match an unknown single segment', () => {
        expect(loginMatcher(segments('log-in'), null, null)).toBeNull();
    });

    it('should not match multiple segments', () => {
        expect(loginMatcher(segments('login', 'extra'), null, null)).toBeNull();
    });

    it('should not match an empty url', () => {
        expect(loginMatcher(segments(), null, null)).toBeNull();
    });
});
