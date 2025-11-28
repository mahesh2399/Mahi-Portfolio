import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Highlight, Profile } from '../../../state/resume.models';
import {
  selectHighlights,
  selectProfile,
} from '../../../state/resume.selectors';
import { fadeInScale, fadeInUp, staggerList } from '../../../shared/animations';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
  animations: [fadeInUp, fadeInScale, staggerList],
})
export class HeroComponent {
  profile$: Observable<Profile> = this.store.select(selectProfile);
  highlights$: Observable<Highlight[]> = this.store.select(selectHighlights);

  constructor(private store: Store) {}

  contact(email: string): void {
    window.open(`mailto:${email}`, '_blank');
  }

  scrollTo(sectionId: string): void {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
