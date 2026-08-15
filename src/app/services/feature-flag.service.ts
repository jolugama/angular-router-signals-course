import {effect, inject, Service} from '@angular/core';
import {HttpClient, httpResource} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';

type FeatureFlags = Record<string, boolean>;

@Service()
export class FeatureFlagService {
    private readonly http = inject(HttpClient);

    private readonly flagsResource = httpResource<FeatureFlags>(
        () => '/api/feature-flags'
    );

    readonly flags = this.flagsResource.value;
    readonly loadError = this.flagsResource.error;

    constructor() {
        effect(() => {
            const error = this.loadError();
            if (error) {
                // without this, canMatch guards would silently treat every flag as disabled
                console.error('[FeatureFlagService] feature flags could not be loaded, all flags are disabled', error);
            }
        });
    }

    isEnabled(flag: string): boolean {
        return this.flags()?.[flag] ?? false;
    }

    keys(): string[] {
        return Object.keys(this.flags() ?? {});
    }

    async toggle(flag: string) {
        const current = this.flags() ?? {};
        const updated = {...current, [flag]: !current[flag]};
        await firstValueFrom(this.http.put<FeatureFlags>('/api/feature-flags', updated));
        this.flagsResource.reload();
    }
}
