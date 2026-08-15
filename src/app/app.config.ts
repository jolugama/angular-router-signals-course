import {ApplicationConfig, inject, provideZonelessChangeDetection} from '@angular/core';
import {
  NavigationError, NoPreloading, PreloadAllModules,
  provideRouter,
  RedirectCommand,
  Router,
  withComponentInputBinding, withDebugTracing,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withPreloading,
  withRouterConfig,
  withViewTransitions,
} from '@angular/router';
import {HttpErrorResponse, provideHttpClient, withInterceptors, withInterceptorsFromDi} from '@angular/common/http';
import {routes} from './app.routes';
import {CustomPreloadingStrategy} from './services/custom-preloading.strategy';
import {httpErrorInterceptor} from './shared/messages/http-error.interceptor';
import {MessagesService} from './shared/messages/messages.service';

export const appConfig: ApplicationConfig = {
    providers: [
      provideRouter(
        routes,
        //withDebugTracing(),
        withRouterConfig({
          //defaultQueryParamsHandling: 'merge'
          onSameUrlNavigation: 'reload',
          canceledNavigationResolution: 'computed',
          resolveNavigationPromiseOnError: true,
          urlUpdateStrategy: 'eager'
        }),
        withComponentInputBinding(),
        // withViewTransitions(),
        withPreloading(CustomPreloadingStrategy),
        withInMemoryScrolling({
          scrollPositionRestoration: 'enabled',
          anchorScrolling: 'enabled'
        }),
        withNavigationErrorHandler((navigationError: NavigationError) => {
          console.error('Navigation error:', navigationError);
          // HTTP failures are already reported by the httpErrorInterceptor
          if (!(navigationError.error instanceof HttpErrorResponse)) {
            inject(MessagesService).showErrors(
              `Could not navigate to ${navigationError.url}: ${navigationError.error?.message ?? navigationError.error}`
            );
          }
          /*
           const router = inject(Router);
           return new RedirectCommand(router.parseUrl('/page-not-found'));
           */
        }),
      ),
      provideZonelessChangeDetection(),
      provideHttpClient(withInterceptors([httpErrorInterceptor]), withInterceptorsFromDi()),
    ]
};

