import { createAction, props } from '@ngrx/store';

export const setActiveProject = createAction(
  '[Resume] Set Active Project',
  props<{ projectId: string | null }>()
);

export const setActiveExperience = createAction(
  '[Resume] Set Active Experience',
  props<{ company: string | null }>()
);

export const setActiveSection = createAction(
  '[UI] Set Active Section',
  props<{ section: string }>()
);

