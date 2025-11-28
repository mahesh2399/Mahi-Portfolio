import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { SkillCategory } from '../../../state/resume.models';
import { selectSkills } from '../../../state/resume.selectors';
import { fadeInScale } from '../../../shared/animations';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
  animations: [fadeInScale],
})
export class SkillsComponent {
  skills$: Observable<SkillCategory[]> = this.store.select(selectSkills);

  constructor(private store: Store) {}
}
