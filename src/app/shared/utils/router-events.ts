import {Signal} from '@angular/core';
import {Event as RouterEvent, Router} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {filter} from 'rxjs';

type RouterEventType = new (...args: any[]) => RouterEvent;

export function routerEventSignal(router: Router, types: RouterEventType[]): Signal<RouterEvent | undefined> {
    return toSignal(
        router.events.pipe(
            filter(event => types.some(type => event instanceof type))
        )
    );
}
