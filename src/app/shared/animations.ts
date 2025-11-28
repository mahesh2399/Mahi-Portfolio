import {
  animate,
  query,
  stagger,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

export const fadeInUp = trigger('fadeInUp', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(32px)' }),
    animate(
      '700ms cubic-bezier(0.16, 1, 0.3, 1)',
      style({ opacity: 1, transform: 'translateY(0)' })
    ),
  ]),
]);

export const fadeInScale = trigger('fadeInScale', [
  transition(':enter', [
    style({ opacity: 0, transform: 'scale(0.92)' }),
    animate(
      '500ms 150ms cubic-bezier(0.16, 1, 0.3, 1)',
      style({ opacity: 1, transform: 'scale(1)' })
    ),
  ]),
]);

export const staggerList = trigger('staggerList', [
  transition(':enter', [
    query(
      ':self, .stagger-item',
      [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        stagger(90, [
          animate(
            '500ms cubic-bezier(0.16, 1, 0.3, 1)',
            style({ opacity: 1, transform: 'translateY(0)' })
          ),
        ]),
      ],
      { optional: true }
    ),
  ]),
]);

export const pulse = trigger('pulse', [
  state(
    'in',
    style({
      boxShadow: '0 0 0 0 rgba(255,255,255,0.4)',
    })
  ),
  transition(':enter', [
    style({ boxShadow: '0 0 0 0 rgba(255,255,255,0.4)' }),
    animate(
      '2s ease-out',
      style({ boxShadow: '0 0 30px 10px rgba(255,255,255,0)' })
    ),
  ]),
]);

