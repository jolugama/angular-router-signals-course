import {describe, expect, it, beforeEach} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {MessagesService} from './messages.service';

describe('MessagesService', () => {

    let service: MessagesService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(MessagesService);
    });

    it('should start without errors', () => {
        expect(service.errors()).toEqual([]);
    });

    it('should show the errors passed in', () => {
        service.showErrors('first error', 'second error');
        expect(service.errors()).toEqual(['first error', 'second error']);
    });

    it('should filter out empty errors', () => {
        service.showErrors('first error', '', 'second error');
        expect(service.errors()).toEqual(['first error', 'second error']);
    });

    it('should replace the previous errors', () => {
        service.showErrors('first error');
        service.showErrors('second error');
        expect(service.errors()).toEqual(['second error']);
    });
});
