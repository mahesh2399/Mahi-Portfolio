import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Education } from '../../../state/resume.models';
import { selectEducation } from '../../../state/resume.selectors';
import { fadeInUp } from '../../../shared/animations';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
  animations: [fadeInUp],
})
export class EducationComponent {
  education$: Observable<Education[]> = this.store.select(selectEducation);

  constructor(private store: Store) {}
}
