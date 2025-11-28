import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/layout/navbar/navbar.component';
import { HeroComponent } from './components/sections/hero/hero.component';
import { ExperienceComponent } from './components/sections/experience/experience.component';
import { ProjectsComponent } from './components/sections/projects/projects.component';
import { SkillsComponent } from './components/sections/skills/skills.component';
import { EducationComponent } from './components/sections/education/education.component';
import { ContactComponent } from './components/sections/contact/contact.component';
import { SectionTitleComponent } from './components/shared/section-title/section-title.component';
import { resumeFeatureKey, resumeReducer } from './state/resume.reducer';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HeroComponent,
    ExperienceComponent,
    ProjectsComponent,
    SkillsComponent,
    EducationComponent,
    ContactComponent,
    SectionTitleComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    StoreModule.forRoot({ [resumeFeatureKey]: resumeReducer }),
    EffectsModule.forRoot([]),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: !isDevMode(),
      name: 'Mahesh Portfolio',
    }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
