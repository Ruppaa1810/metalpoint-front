import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';

import { routes } from './app.routes';
import MyPreset from '../theme/my-preset';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { MessageService } from 'primeng/api';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
    // El interceptor también muestra toasts, por eso el MessageService va acá y no en app.ts
    MessageService,

    provideAnimationsAsync(),
    providePrimeNG({
      ripple: true,
      // Textos de PrimeNG que vienen en inglés
      translation: {
        accept: 'Sí',
        reject: 'No',
        emptyMessage: 'No hay resultados',
        emptyFilterMessage: 'No hay resultados',
        passwordPrompt: 'Ingresá una contraseña',
        weak: 'Débil',
        medium: 'Media',
        strong: 'Fuerte',
      },
      theme: {
        preset: MyPreset,
        options: {
          darkModeSelector: '.app-dark'
        },
      },

    })
  ]
};