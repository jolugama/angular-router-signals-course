import {beforeEach, describe, expect, it, vi} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {DevToolbarComponent} from './dev-toolbar.component';
import {FeatureFlagService} from '../../services/feature-flag.service';

describe('DevToolbarComponent', () => {

    let fixture: ComponentFixture<DevToolbarComponent>;
    let toggle: ReturnType<typeof vi.fn>;
    let navigateByUrl: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        toggle = vi.fn(() => Promise.resolve());
        navigateByUrl = vi.fn(() => Promise.resolve(true));
        TestBed.configureTestingModule({
            imports: [DevToolbarComponent],
            providers: [
                {
                    provide: FeatureFlagService,
                    useValue: {
                        keys: () => ['new-home', 'legacy-home'],
                        isEnabled: (flag: string) => flag === 'new-home',
                        toggle,
                    },
                },
                {provide: Router, useValue: {navigateByUrl}},
            ],
        });
        fixture = TestBed.createComponent(DevToolbarComponent);
        fixture.detectChanges();
    });

    it('should display a checkbox per feature flag', () => {
        const checkboxes = fixture.nativeElement
            .querySelectorAll('input[type=checkbox]') as NodeListOf<HTMLInputElement>;

        expect(checkboxes.length).toBe(2);
        expect(checkboxes[0].checked).toBe(true);
        expect(checkboxes[1].checked).toBe(false);
    });

    it('should toggle the flag when the checkbox changes', () => {
        const checkbox = fixture.nativeElement
            .querySelector('input[type=checkbox]') as HTMLInputElement;

        checkbox.click();

        expect(toggle).toHaveBeenCalledWith('new-home');
    });

    it('should navigate to the failing route on demo error', async () => {
        fixture.nativeElement.querySelector('.demo-error-btn').click();
        await fixture.whenStable();

        expect(navigateByUrl).toHaveBeenCalledWith('/fail');
    });

    it('should swallow navigation errors triggered by the demo error', async () => {
        navigateByUrl.mockRejectedValueOnce(new Error('resolver failed!'));

        await expect(fixture.componentInstance.demoError()).resolves.toBeUndefined();
    });
});
