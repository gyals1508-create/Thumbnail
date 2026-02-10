import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * 2026-02-09: Tailwind CSS 클래스 합성을 위한 cn 유틸리티 함수 추가
 * clsx와 tailwind-merge를 사용하여 클래스 충돌을 방지하고 조건부 스타일링을 편리하게 함
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
