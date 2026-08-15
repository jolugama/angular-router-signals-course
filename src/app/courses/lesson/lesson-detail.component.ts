import {Component, effect, inject, input, Signal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink, ROUTER_OUTLET_DATA} from '@angular/router';
import {Title} from '@angular/platform-browser';
import {LessonDetail} from '../model/lesson-detail';
import {LessonProgressService} from '../services/lesson-progress.service';
import {VideoPlaceholderComponent} from '../../shared/video-placeholder/video-placeholder.component';
import {CaptionsConfig} from "../course/course.component";
import {logLifecycle} from '../../shared/utils/lifecycle-logging';

@Component({
    selector: 'lesson',
    templateUrl: './lesson-detail.component.html',
    styleUrls: ['./lesson-detail.component.css'],
  imports: [VideoPlaceholderComponent, RouterLink],
})
export class LessonDetailComponent {
    private readonly title = inject(Title);
    private readonly progress = inject(LessonProgressService);

    readonly lesson = input<LessonDetail>();
    readonly courseUrl = input<string>();

  protected readonly captionsConfig = inject(ROUTER_OUTLET_DATA) as Signal<CaptionsConfig>;

  protected readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

    constructor() {
        logLifecycle('LessonDetail');
        effect(() => {
            const lesson = this.lesson();
            if (lesson) {
                this.title.setTitle(lesson.description);
                this.progress.markVisited(lesson.seqNo);
            }
        });
    }

    async reloadLesson() {
        await this.router.navigate(["."], {
          relativeTo: this.route
        });
    }
}
