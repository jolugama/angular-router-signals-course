import {beforeEach, describe, expect, it} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Event as RouterEvent, NavigationEnd, NavigationStart, Router} from '@angular/router';
import {Subject} from 'rxjs';
import {LoadingComponent} from './loading.component';
import {LoadingService} from './loading.service';

describe('LoadingComponent', () => {

    let fixture: ComponentFixture<LoadingComponent>;
    let loadingService: LoadingService;
    let events: Subject<RouterEvent>;

    function setDetectRoutingOngoing(detect: boolean) {
        fixture.componentRef.setInput('detectRoutingOngoing', detect);
        fixture.detectChanges();
    }

    beforeEach(() => {
        events = new Subject<RouterEvent>();
        TestBed.configureTestingModule({
            imports: [LoadingComponent],
            providers: [{provide: Router, useValue: {events}}],
        });
        fixture = TestBed.createComponent(LoadingComponent);
        loadingService = TestBed.inject(LoadingService);
    });

    it('should not be loading initially', () => {
        fixture.detectChanges();
        expect(fixture.componentInstance.loading()).toBe(false);
    });

    it('should turn loading on while a navigation is ongoing', () => {
        setDetectRoutingOngoing(true);

        events.next(new NavigationStart(1, '/courses'));
        fixture.detectChanges();
        expect(loadingService.loading()).toBe(true);

        events.next(new NavigationEnd(1, '/courses', '/courses'));
        fixture.detectChanges();
        expect(loadingService.loading()).toBe(false);
    });

    it('should ignore navigation events when routing detection is off', () => {
        setDetectRoutingOngoing(false);

        events.next(new NavigationStart(1, '/courses'));
        fixture.detectChanges();

        expect(loadingService.loading()).toBe(false);
    });
});
