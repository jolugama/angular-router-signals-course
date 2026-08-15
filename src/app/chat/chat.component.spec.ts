import {beforeEach, describe, expect, it} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {ChatComponent} from './chat.component';

describe('ChatComponent', () => {

    let fixture: ComponentFixture<ChatComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({imports: [ChatComponent]});
        fixture = TestBed.createComponent(ChatComponent);
        fixture.detectChanges();
    });

    it('should display the chat widget', () => {
        expect(fixture.nativeElement.querySelector('.chat-widget')).not.toBeNull();
        expect(fixture.nativeElement.querySelector('.chat-header').textContent)
            .toContain('Helpdesk Chat');
    });

    it('should display an empty message input', () => {
        const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;

        expect(textarea.value).toBe('');
        expect(textarea.placeholder).toBe('How can we help you?');
    });
});
