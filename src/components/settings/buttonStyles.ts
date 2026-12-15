import type { CSSProperties } from 'react';

export const SETTINGS_ASSISTIVE_BUTTON_STYLE = {
  '--button-bg': 'var(--color-background-normal-normal)',
  '--button-text': 'var(--color-label-neutral)',
  '--button-pressed-bg': 'var(--color-background-normal-alternative)',
  '--button-pressed-text': 'var(--color-label-neutral)',
  '--button-focused-bg': 'var(--color-background-normal-alternative)',
  '--button-focused-text': 'var(--color-label-neutral)',
} as CSSProperties;

export const SETTINGS_ASSISTIVE_ACTIVE_STYLE = {
  '--button-bg': 'var(--color-background-normal-alternative)',
  '--button-text': 'var(--color-label-normal)',
  '--button-border': 'var(--color-line-solid-neutral)',
  '--button-pressed-bg': 'var(--color-background-normal-alternative)',
  '--button-pressed-text': 'var(--color-label-normal)',
  '--button-pressed-border': 'var(--color-line-solid-neutral)',
  '--button-focused-bg': 'var(--color-background-normal-alternative)',
  '--button-focused-text': 'var(--color-label-normal)',
  '--button-focused-border': 'var(--color-line-solid-neutral)',
  borderWidth: '1.5px',
} as CSSProperties;

export const SETTINGS_OUTLINED_PRIMARY_STYLE = {
  '--button-bg': 'var(--color-primary-subtle)',
  '--button-text': 'var(--color-primary-normal)',
  '--button-border': 'var(--color-line-solid-primary)',
  '--button-pressed-bg': 'var(--color-periwinkle-100)',
  '--button-pressed-text': 'var(--color-primary-normal)',
  '--button-pressed-border': 'var(--color-line-solid-primary)',
  '--button-focused-bg': 'var(--color-periwinkle-100)',
  '--button-focused-text': 'var(--color-primary-normal)',
  '--button-focused-border': 'var(--color-line-solid-primary)',
  borderWidth: '1.5px',
} as CSSProperties;

export const SETTINGS_SECONDARY_BUTTON_STYLE = {
  '--button-bg': 'var(--color-secondary-rest)',
  '--button-text': 'var(--color-static-white)',
  '--button-pressed-bg': 'var(--color-secondary-pressed)',
  '--button-pressed-text': 'var(--color-static-white)',
  '--button-focused-bg': 'var(--color-secondary-focused)',
  '--button-focused-text': 'var(--color-static-white)',
} as CSSProperties;
