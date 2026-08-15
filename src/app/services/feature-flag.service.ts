import {inject, Service} from '@angular/core';
import {HttpClient, httpResource} from '@angular/common/http';
import {putAndReload} from '../shared/utils/http';

type FeatureFlags = Record<string, boolean>;

@Service()
export class FeatureFlagService {
    private readonly http = inject(HttpClient);

    private readonly flagsResource = httpResource<FeatureFlags>(
        () => '/api/feature-flags'
    );

    readonly flags = this.flagsResource.value;

    isEnabled(flag: string): boolean {
        return this.flags()?.[flag] ?? false;
    }

    keys(): string[] {
        return Object.keys(this.flags() ?? {});
    }

    async toggle(flag: string) {
        const current = this.flags() ?? {};
        const updated = {...current, [flag]: !current[flag]};
        await putAndReload(this.http, '/api/feature-flags', updated, this.flagsResource);
    }
}
