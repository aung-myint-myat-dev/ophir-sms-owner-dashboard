import { packages } from "../../../Database/packages";
import { schools } from "../../../Database/schools";

export const displayValue = (value) => value === null || value === undefined || String(value).trim() === "" ? "—" : value;
export const packageName = (id) => packages.find((item) => item.id === Number(id))?.name ?? `Package #${id}`;
export const schoolName = (id) => schools.find((item) => item.id === Number(id))?.name ?? `School #${id}`;
