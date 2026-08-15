import {describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {Route, UrlSegment} from '@angular/router';
import {featureFlagGuard} from './feature-flag.guard';
import {FeatureFlagService} from './feature-flag.service';

function runGuard(flag: string, enabledFlags: string[]) {
    TestBed.configureTestingModule({
        providers: [
            {
                provide: FeatureFlagService,
                useValue: {isEnabled: (f: string) => enabledFlags.includes(f)},
            },
        ],
    });
    const route: Route = {path: 'home'};
    const segments: UrlSegment[] = [new UrlSegment('home', {})];
    return TestBed.runInInjectionContext(() => featureFlagGuard(flag)(route, segments));
}

describe('featureFlagGuard', () => {

    it('should match the route when the flag is enabled', () => {
        expect(runGuard('homeV2', ['homeV2'])).toBe(true);
    });

    it('should not match the route when the flag is disabled', () => {
        expect(runGuard('homeV2', [])).toBe(false);
    });
});
