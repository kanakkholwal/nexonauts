const UNITS = ["B", "KB", "MB", "GB"];

export function formatBytes(bytes: number): string {
	if (bytes <= 0) return "0 B";
	const power = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), UNITS.length - 1);
	return `${(bytes / 1024 ** power).toFixed(power === 0 ? 0 : 2)} ${UNITS[power]}`;
}
