import {beforeEach, describe, expect, it} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {MessagesComponent} from './messages.component';
import {MessagesService} from './messages.service';

describe('MessagesComponent', () => {

    let fixture: ComponentFixture<MessagesComponent>;
    let component: MessagesComponent;
    let messagesService: MessagesService;

    function messages() {
        return Array.from(
            fixture.nativeElement.querySelectorAll('.message-text') as NodeListOf<HTMLElement>
        ).map(el => el.textContent.trim());
    }

    beforeEach(() => {
        TestBed.configureTestingModule({imports: [MessagesComponent]});
        fixture = TestBed.createComponent(MessagesComponent);
        component = fixture.componentInstance;
        messagesService = TestBed.inject(MessagesService);
    });

    it('should not display anything when there are no errors', () => {
        fixture.detectChanges();

        expect(component.showMessages()).toBe(false);
        expect(messages()).toEqual([]);
    });

    it('should display the errors of the messages service', () => {
        messagesService.showErrors('Course not found');
        fixture.detectChanges();

        expect(component.showMessages()).toBe(true);
        expect(messages()).toEqual(['Course not found']);
    });

    it('should hide the messages when closed', () => {
        messagesService.showErrors('Course not found');
        fixture.detectChanges();

        component.onClose();
        fixture.detectChanges();

        expect(component.showMessages()).toBe(false);
        expect(messages()).toEqual([]);
    });
});
