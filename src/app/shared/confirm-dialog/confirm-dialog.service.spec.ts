import {describe, expect, it, beforeEach} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {ConfirmDialogService} from './confirm-dialog.service';

describe('ConfirmDialogService', () => {

    let service: ConfirmDialogService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(ConfirmDialogService);
    });

    it('should start closed and without a message', () => {
        expect(service.isOpen()).toBe(false);
        expect(service.message()).toBe('');
    });

    it('should open the dialog with the given message', () => {
        service.confirm('Leave anyway?');
        expect(service.isOpen()).toBe(true);
        expect(service.message()).toBe('Leave anyway?');
    });

    it('should resolve with true when confirmed', async () => {
        const result = service.confirm('Leave anyway?');
        service.answer(true);
        await expect(result).resolves.toBe(true);
        expect(service.isOpen()).toBe(false);
    });

    it('should resolve with false when rejected', async () => {
        const result = service.confirm('Leave anyway?');
        service.answer(false);
        await expect(result).resolves.toBe(false);
        expect(service.isOpen()).toBe(false);
    });

    it('should ignore an answer when no confirmation is pending', () => {
        expect(() => service.answer(true)).not.toThrow();
        expect(service.isOpen()).toBe(false);
    });
});
