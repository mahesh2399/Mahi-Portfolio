import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Project } from '../../../state/resume.models';
import {
  selectProjects,
  selectSelectedProjectId,
} from '../../../state/resume.selectors';
import { setActiveProject } from '../../../state/resume.actions';
import { fadeInScale, staggerList } from '../../../shared/animations';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  animations: [fadeInScale, staggerList],
})
export class ProjectsComponent {
  projects$: Observable<Project[]> = this.store.select(selectProjects);
  selectedProjectId$ = this.store.select(selectSelectedProjectId);

  constructor(private store: Store) {}

  setActive(projectId: string): void {
    this.store.dispatch(setActiveProject({ projectId }));
  }
}
