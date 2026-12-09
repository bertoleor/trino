import { cubicBezier } from 'motion/react';

export const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
export const ENTER_DURATION = 0.28;
export const SCENE_DURATION = 0.42;
export const FEEDBACK_DURATION = 0.16;

export function getEnterTransition(reduceMotion: boolean) {
  return reduceMotion ? { duration: 0.01 } : { duration: ENTER_DURATION, ease: BRAND_EASE };
}

export function getSceneTransition(reduceMotion: boolean) {
  return reduceMotion ? { duration: 0.01 } : { duration: SCENE_DURATION, ease: BRAND_EASE };
}

export function getFeedbackTransition(reduceMotion: boolean) {
  return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}