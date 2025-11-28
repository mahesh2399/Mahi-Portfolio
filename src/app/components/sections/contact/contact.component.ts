import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Profile } from '../../../state/resume.models';
import { selectProfile } from '../../../state/resume.selectors';
import { fadeInScale } from '../../../shared/animations';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  animations: [fadeInScale],
})
export class ContactComponent {
  profile$: Observable<Profile> = this.store.select(selectProfile);

  constructor(private store: Store) {}

  openLink(type: 'email' | 'phone', value: string): void {
    const href = type === 'email' ? `mailto:${value}` : `tel:${value}`;
    window.open(href, '_blank');
  }
}
