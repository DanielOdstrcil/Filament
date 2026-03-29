import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideServerRendering } from '@angular/platform-server';

// Funkce pro bootstrap Angular aplikace na serveru
const bootstrap = () => bootstrapApplication(AppComponent, {
  providers: [
    provideServerRendering()
  ]
});

export default bootstrap;
