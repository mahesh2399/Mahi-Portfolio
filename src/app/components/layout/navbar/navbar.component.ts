import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectActiveSection } from '../../../state/resume.selectors';
import { setActiveSection } from '../../../state/resume.actions';

export interface NavSection {
  id: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @Input() sections: NavSection[] = [];
  activeSection$: Observable<string> = this.store.select(selectActiveSection);
  menuOpen = false;

  constructor(private store: Store) {}

  scrollTo(sectionId: string): void {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.store.dispatch(setActiveSection({ section: sectionId }));
    this.menuOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}
