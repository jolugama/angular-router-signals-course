import {describe, expect, it, beforeEach} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {LoadingService} from './loading.service';

describe('LoadingService', () => {

    let service: LoadingService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(LoadingService);
    });

    it('should start with loading off', () => {
        expect(service.loading()).toBe(false);
    });

    it('should turn loading on and off', () => {
        service.loadingOn();
        expect(service.loading()).toBe(true);

        service.loadingOff();
        expect(service.loading()).toBe(false);
    });
});
