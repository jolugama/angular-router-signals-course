import {DestroyRef, inject} from '@angular/core';

export function logLifecycle(name: string) {
    console.log(`[${name}] created`);
    inject(DestroyRef).onDestroy(() => console.log(`[${name}] destroyed`));
}
