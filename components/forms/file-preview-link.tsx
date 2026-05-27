import { Button } from "@/components/ui/button";

type FilePreviewLinkProps = {
  label?: string;
  url: string | null;
};

export function FilePreviewLink({ label = "Lihat file", url }: FilePreviewLinkProps) {
  if (!url) return null;

  return (
    <Button asChild size="sm" variant="outline">
      <a href={url} rel="noreferrer" target="_blank">{label}</a>
    </Button>
  );
}
