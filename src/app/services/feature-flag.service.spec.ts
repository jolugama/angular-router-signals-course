import {beforeEach, describe, expect, it} from 'vitest';
import {ApplicationRef} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {provideHttpClient} from '@angular/common/http';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {FeatureFlagService} from './feature-flag.service';

describe('FeatureFlagService', () => {

    let service: FeatureFlagService;
    let http: HttpTestingController;

    async function loadFlags(flags: Record<string, boolean>) {
        TestBed.tick();
        http.expectOne('/api/feature-flags').flush(flags);
        await TestBed.inject(ApplicationRef).whenStable();
    }

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });
        service = TestBed.inject(FeatureFlagService);
        http = TestBed.inject(HttpTestingController);
    });

    it('should report flags as disabled before they are loaded', () => {
        expect(service.isEnabled('homeV2')).toBe(false);
        expect(service.keys()).toEqual([]);
    });

    it('should load the feature flags from the backend', async () => {
        await loadFlags({homeV2: true, chat: false});

        expect(service.flags()).toEqual({homeV2: true, chat: false});
        expect(service.isEnabled('homeV2')).toBe(true);
        expect(service.isEnabled('chat')).toBe(false);
        expect(service.isEnabled('unknown')).toBe(false);
        expect(service.keys()).toEqual(['homeV2', 'chat']);
    });

    it('should toggle a flag and reload the flags', async () => {
        await loadFlags({homeV2: false, chat: false});

        const toggle = service.toggle('homeV2');

        const req = http.expectOne('/api/feature-flags');
        expect(req.request.method).toBe('PUT');
        expect(req.request.body).toEqual({homeV2: true, chat: false});
        req.flush({homeV2: true, chat: false});

        await toggle;

        await loadFlags({homeV2: true, chat: false});

        expect(service.isEnabled('homeV2')).toBe(true);
        http.verify();
    });
});
