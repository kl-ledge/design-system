/** What App hands every page: its own title (rendered as the h1) and the repo files shown in its CodeTabs. Pages get these
 *  as props instead of importing the registry, so registry → pages stays one-way. */
export interface PageProps {
  title: string;
  sources: string[];
}
