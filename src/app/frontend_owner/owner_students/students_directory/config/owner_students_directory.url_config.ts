const page = '/frontend_owner/owner_students/students_directory';
export const OWNER_STUDENTS_DIRECTORY_URLS = { page, overview: page + '?view=overview', active: page + '?view=Active', pending: page + '?view=Pending', noticePeriod: page + '?view=Notice%20Period', checkedOut: page + '?view=Checked%20Out', detail: (id: string) => page + '/' + encodeURIComponent(id) } as const;
