import {describe, expect, it, vi} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {ActivatedRouteSnapshot, Router, RouterStateSnapshot} from '@angular/router';
import {confirmExitGuard} from './confirm-exit.guard';
import {ConfirmDialogService} from '../shared/confirm-dialog/confirm-dialog.service';
import {ConfirmRouteExit} from '../shared/confirm-dialog/confirm-route-exit';

function setup(info: unknown, confirmResult = Promise.resolve(true)) {
    const confirm = vi.fn(() => confirmResult);
    TestBed.configureTestingModule({
        providers: [
            {provide: Router, useValue: {currentNavigation: () => ({extras: {info}})}},
            {provide: ConfirmDialogService, useValue: {confirm}},
        ],
    });
    return confirm;
}

function runGuard(component: ConfirmRouteExit) {
    return TestBed.runInInjectionContext(() =>
        confirmExitGuard(
            component,
            {} as ActivatedRouteSnapshot,
            {} as RouterStateSnapshot,
            {} as RouterStateSnapshot,
        )
    );
}

const withChanges: ConfirmRouteExit = {hasUnsavedChanges: () => true};
const withoutChanges: ConfirmRouteExit = {hasUnsavedChanges: () => false};

describe('confirmExitGuard', () => {

    it('should exit without confirmation when the navigation asks to skip it', () => {
        const confirm = setup({skipConfirm: true});

        expect(runGuard(withChanges)).toBe(true);
        expect(confirm).not.toHaveBeenCalled();
    });

    it('should exit without confirmation when there are no unsaved changes', () => {
        const confirm = setup(undefined);

        expect(runGuard(withoutChanges)).toBe(true);
        expect(confirm).not.toHaveBeenCalled();
    });

    it('should ask for confirmation when there are unsaved changes', async () => {
        const confirm = setup(undefined, Promise.resolve(false));

        const result = runGuard(withChanges);

        expect(confirm).toHaveBeenCalledWith('You have unsaved changes. Leave anyway?');
        await expect(result).resolves.toBe(false);
    });
});
