export function formatDate(dateStr: Date | undefined): string {
    if (!dateStr) return "";
    const date = new Date(dateStr);

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

export function formatDateTime(isoString?: string): string {

    if (!isoString) return "-";

    const date = new Date(isoString);

    if (isNaN(date.getTime())) return "-";

    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "pm" : "am";

    hours = hours % 12 || 12;

    const time = `${hours}:${minutes} ${ampm}`;

    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();

    return `${time} - ${day}/${month}/${year}`;
}

export function formatFilterDate(dateStr: Date | undefined): string {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const formatted = date.toISOString().split('T')[0];
    return formatted;
}
