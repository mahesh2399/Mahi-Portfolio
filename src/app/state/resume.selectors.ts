import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ResumeState } from './resume.models';
import { resumeFeatureKey } from './resume.reducer';

export const selectResumeState =
  createFeatureSelector<ResumeState>(resumeFeatureKey);

export const selectProfile = createSelector(
  selectResumeState,
  (state) => state.profile
);

export const selectHighlights = createSelector(
  selectResumeState,
  (state) => state.highlights
);

export const selectExperiences = createSelector(
  selectResumeState,
  (state) => state.experiences
);

export const selectProjects = createSelector(
  selectResumeState,
  (state) => state.projects
);

export const selectSkills = createSelector(
  selectResumeState,
  (state) => state.skills
);

export const selectEducation = createSelector(
  selectResumeState,
  (state) => state.education
);

export const selectSelectedProjectId = createSelector(
  selectResumeState,
  (state) => state.selectedProjectId
);

export const selectSelectedExperienceCompany = createSelector(
  selectResumeState,
  (state) => state.selectedExperienceCompany
);

export const selectActiveSection = createSelector(
  selectResumeState,
  (state) => state.activeSection
);

