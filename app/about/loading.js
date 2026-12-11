import JarLoader from "@/components/JarLoader";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <JarLoader label="Loading content…" />
    </div>
  );
}
