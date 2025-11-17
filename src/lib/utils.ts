import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const logo ='https://github.com/Ashiish-Agarwal/image-/blob/main/Screenshot%202025-11-17%20at%2000-23-53%20Antiga%20driving%20school%20%C3%A9cole%20moto%20enfant.png?raw=true'