import {beforeEach, describe, expect, it} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {ConfirmDialogComponent} from './confirm-dialog.component';
import {ConfirmDialogService} from './confirm-dialog.service';

describe('ConfirmDialogComponent', () => {

    let fixture: ComponentFixture<ConfirmDialogComponent>;
    let confirmDialog: ConfirmDialogService;

    function button(selector: string): HTMLButtonElement {
        return fixture.nativeElement.querySelector(selector);
    }

    beforeEach(() => {
        TestBed.configureTestingModule({imports: [ConfirmDialogComponent]});
        fixture = TestBed.createComponent(ConfirmDialogComponent);
        confirmDialog = TestBed.inject(ConfirmDialogService);
    });

    it('should be hidden while no confirmation is pending', () => {
        fixture.detectChanges();
        expect(button('.confirm-dialog')).toBeNull();
    });

    it('should display the confirmation message', () => {
        confirmDialog.confirm('Leave anyway?');
        fixture.detectChanges();

        expect(fixture.nativeElement.querySelector('.confirm-message').textContent)
            .toContain('Leave anyway?');
    });

    it('should confirm when leave is clicked', async () => {
        const confirmed = confirmDialog.confirm('Leave anyway?');
        fixture.detectChanges();

        button('.confirm-btn-primary').click();
        fixture.detectChanges();

        await expect(confirmed).resolves.toBe(true);
        expect(button('.confirm-dialog')).toBeNull();
    });

    it('should reject when stay is clicked', async () => {
        const confirmed = confirmDialog.confirm('Leave anyway?');
        fixture.detectChanges();

        button('.confirm-btn-ghost').click();
        fixture.detectChanges();

        await expect(confirmed).resolves.toBe(false);
    });

    it('should reject when the overlay is clicked', async () => {
        const confirmed = confirmDialog.confirm('Leave anyway?');
        fixture.detectChanges();

        button('.confirm-overlay').click();
        fixture.detectChanges();

        await expect(confirmed).resolves.toBe(false);
    });
});
