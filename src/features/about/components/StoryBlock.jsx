import { Button, SectionHeader } from "../../../components/common";

export default function StoryBlock({ story, onOpenBooking }) {
  if (!story) return null;
  return (
    <div className="flex flex-col justify-between gap-6 border-b border-stone-200 pb-10 lg:flex-row lg:items-end">
      <SectionHeader eyebrow={story.eyebrow} title={story.title} description={story.description} />
      <div className="shrink-0">
        <Button variant="dark" onClick={onOpenBooking}>
          {story.ctaLabel || "Book A Table"}
        </Button>
      </div>
    </div>
  );
}