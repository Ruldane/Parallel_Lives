export function hoursMinutes(time: string): [number, number] {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return [hours % 24, minutes];
}

/** 23:04 is printed "23 h 04", 24:10 is printed "0 h 10". */
export function sayTime(time: string): string {
  const [hours, minutes] = hoursMinutes(time);
  return `${hours}\u00a0h\u00a0${String(minutes).padStart(2, "0")}`;
}
