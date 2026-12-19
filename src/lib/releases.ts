import { getProjects } from './content';

export type Release = {
  name: string;
  version: string;
  date: Date;
  url: string;
};

type RegistryEntry = {
  time: Record<string, string>;
  versions: Record<string, unknown>;
};

const REGISTRY_URL = 'https://registry.npmjs.org';
const TIMEOUT_MS = 15_000;

const getPackageReleases = async (name: string): Promise<Release[]> => {
  const response = await fetch(`${REGISTRY_URL}/${name}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  // Failing the build keeps the live site, rather than publishing an empty changelog.
  if (!response.ok) {
    throw new Error(`npm registry returned ${response.status} for ${name}`);
  }
  const entry = (await response.json()) as RegistryEntry;
  return Object.keys(entry.versions).flatMap((version) => {
    const published = entry.time[version];
    return published
      ? [
          {
            name,
            version,
            date: new Date(published),
            url: `https://www.npmjs.com/package/${name}/v/${version}`,
          },
        ]
      : [];
  });
};

/** Every npm release of the published projects, newest first. */
export const getReleases = async (): Promise<Release[]> => {
  const projects = await getProjects();
  const names = projects.flatMap((project) => project.data.npm);
  const releases = await Promise.all(names.map(getPackageReleases));
  return releases.flat().sort((a, b) => b.date.valueOf() - a.date.valueOf());
};
