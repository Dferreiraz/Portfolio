function SectionHeader({ title }) {
  return (
    <div className="mb-10 text-center sm:mb-16">
      <h2 className="mb-5 text-[clamp(28px,6vw,56px)] font-bold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="mx-auto h-1 w-16 rounded-full bg-primary"></div>
    </div>
  );
}

export default SectionHeader;
