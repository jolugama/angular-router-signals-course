import {computed, inject, Injectable, Service, signal} from '@angular/core';
import {HttpClient, httpResource} from '@angular/common/http';
import {putAndReload} from '../../shared/utils/http';

@Injectable()
export class LessonProgressService {
    private readonly http = inject(HttpClient);
    private readonly courseUrl = signal('');

    constructor() {
      console.log("[LessonProgressService] created.");
    }

    private readonly progressResource = httpResource<number[]>(
        () => this.courseUrl() ? `/api/progress/${this.courseUrl()}` : undefined
    );

    readonly visited = computed(() => new Set(this.progressResource.value() ?? []));
    readonly visitedCount = computed(() => this.visited().size);

    initialize(courseUrl: string) {
        this.courseUrl.set(courseUrl);
    }

    isVisited(seqNo: number): boolean {
        return this.visited().has(seqNo);
    }

    async markVisited(seqNo: number) {
        if (this.visited().has(seqNo)) return;
        await this.saveVisited([...this.visited(), seqNo]);
    }

    async toggleVisited(seqNo: number) {
        const current = this.visited();
        await this.saveVisited(current.has(seqNo)
            ? [...current].filter(n => n !== seqNo)
            : [...current, seqNo]);
    }

    private async saveVisited(visited: number[]) {
        await putAndReload(
            this.http,
            `/api/progress/${this.courseUrl()}`,
            {visited},
            this.progressResource
        );
    }
}
