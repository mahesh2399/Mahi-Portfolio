import {
  AfterViewInit,
  Component,
  HostListener,
} from '@angular/core';
import { Store } from '@ngrx/store';
import { setActiveSection } from './state/resume.actions';
import { NavSection } from './components/layout/navbar/navbar.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements AfterViewInit {
  sections: NavSection[] = [
    { id: 'home', label: 'Home' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  readonly currentYear = new Date().getFullYear();

  private sectionOffsets: Record<string, number> = {};
  private currentSection = this.sections[0]?.id ?? 'home';

  constructor(private store: Store) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.captureSectionOffsets();
      this.updateActiveSection();
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateActiveSection();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.captureSectionOffsets();
  }

  private captureSectionOffsets(): void {
    const offsets: Record<string, number> = {};
    this.sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        offsets[id] = element.getBoundingClientRect().top + window.scrollY;
      }
    });

    if (Object.keys(offsets).length) {
      this.sectionOffsets = offsets;
    }
  }

  private updateActiveSection(): void {
    if (!Object.keys(this.sectionOffsets).length) {
      this.captureSectionOffsets();
      return;
    }

    const scrollPosition = window.scrollY + window.innerHeight / 3;
    let active = this.sections[0]?.id ?? 'home';

    for (const section of this.sections) {
      const offset = this.sectionOffsets[section.id];
      if (offset !== undefined && scrollPosition >= offset) {
        active = section.id;
      }
    }

    if (active !== this.currentSection) {
      this.currentSection = active;
      this.store.dispatch(setActiveSection({ section: active }));
    }
  }
}
