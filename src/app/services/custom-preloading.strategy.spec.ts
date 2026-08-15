import {describe, expect, it, beforeEach, vi} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {Route} from '@angular/router';
import {firstValueFrom, of} from 'rxjs';
import {CustomPreloadingStrategy} from './custom-preloading.strategy';

describe('CustomPreloadingStrategy', () => {

    let strategy: CustomPreloadingStrategy;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        strategy = TestBed.inject(CustomPreloadingStrategy);
    });

    it('should preload routes flagged with preload data', async () => {
        const route: Route = {path: 'courses', data: {preload: true}};
        const load = vi.fn(() => of('loaded'));

        const result = await firstValueFrom(strategy.preload(route, load));

        expect(load).toHaveBeenCalled();
        expect(result).toBe('loaded');
    });

    it('should not preload routes without the preload flag', async () => {
        const load = vi.fn(() => of('loaded'));

        const result = await firstValueFrom(strategy.preload({path: 'about'}, load));

        expect(load).not.toHaveBeenCalled();
        expect(result).toBeNull();
    });

    it('should not preload routes where the preload flag is false', async () => {
        const load = vi.fn(() => of('loaded'));

        const result = await firstValueFrom(
            strategy.preload({path: 'about', data: {preload: false}}, load)
        );

        expect(load).not.toHaveBeenCalled();
        expect(result).toBeNull();
    });
});
