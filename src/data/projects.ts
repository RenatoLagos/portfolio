import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** Visible projects, by `order` and then newest first. */
export async function getProjects(): Promise<Project[]> {
    const entries = await getCollection("projects", (entry: Project) => entry.data.show !== false);
    return entries.sort(
        (a, b) => a.data.order - b.data.order || b.data.date.getTime() - a.data.date.getTime(),
    );
}

export const shortName = ({ data }: Project) => data.title.split(" — ")[0];

export const when = ({ data }: Project) => data.period ?? String(data.date.getUTCFullYear());
