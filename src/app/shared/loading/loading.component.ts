import {Component, effect, inject, input} from '@angular/core';
import {LoadingService} from './loading.service';
import {routerEventSignal} from '../utils/router-events';
import {
    NavigationCancel,
    NavigationEnd,
    NavigationError,
    NavigationStart,
    RouteConfigLoadEnd,
    RouteConfigLoadStart,
    Router,
} from '@angular/router';

@Component({
    selector: 'loading',
    templateUrl: './loading.component.html',
    styleUrls: ['./loading.component.css'],
    imports: [],
})
export class LoadingComponent {

    private loadingService = inject(LoadingService);

    readonly detectRoutingOngoing = input(false);
    readonly loading = this.loadingService.loading;

    readonly router = inject(Router);

  private readonly navStart = routerEventSignal(this.router, [NavigationStart, RouteConfigLoadStart]);

  private readonly navEnd = routerEventSignal(this.router,
    [NavigationEnd, NavigationError, NavigationCancel, RouteConfigLoadEnd]);

  constructor() {
    effect(() => {
      const start = this.navStart();
      const detect = this.detectRoutingOngoing();
      if (!start || !detect) return;
      this.loadingService.loadingOn();
    });

    effect(() => {
      const end = this.navEnd();
      const detect = this.detectRoutingOngoing();
      if (!end || !detect) return;
      this.loadingService.loadingOff();
    });
  }

}
