import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Experience } from '../../../state/resume.models';
import {
  selectExperiences,
  selectSelectedExperienceCompany,
} from '../../../state/resume.selectors';
import { setActiveExperience } from '../../../state/resume.actions';
import { fadeInUp, staggerList } from '../../../shared/animations';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss'],
  animations: [fadeInUp, staggerList],
})
export class ExperienceComponent {
  experiences$: Observable<Experience[]> = this.store.select(selectExperiences);
  activeCompany$: Observable<string | null> = this.store.select(
    selectSelectedExperienceCompany
  );

  constructor(private store: Store) {}

  selectExperience(company: string): void {
    this.store.dispatch(setActiveExperience({ company }));
  }
}
