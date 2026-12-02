import Image from "next/image";

const GALLERY_PHOTOS = [
  {
    src: "/images/gallery/tree-plantation.jpg",
    title: "Green Neighborhood Tree Plantation",
    category: "Environment",
  },
  {
    src: "/images/gallery/food-drive.jpg",
    title: "Community Food Bank & Meal Drive",
    category: "Food Security",
  },
  {
    src: "/images/gallery/park-cleanup.jpg",
    title: "Coastal & Park Cleanup Campaign",
    category: "Clean Cities",
  },
  {
    src: "/images/gallery/youth-workshop.jpg",
    title: "Youth Education & Skills Workshop",
    category: "Education",
  },
  {
    src: "/images/gallery/winter-relief.jpg",
    title: "Relief & Essential Supplies Drive",
    category: "Social Welfare",
  },
  {
    src: "/images/gallery/health-camp.jpg",
    title: "Community Blood & Health Camp",
    category: "Healthcare",
  },
];

export default function GallerySection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#F5A000]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#092C5C]">
            Community Gallery
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#092C5C] sm:text-4xl">
            Moments of Service in Action
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Snapshots from neighborhood drives, relief efforts, workshops, and volunteer gatherings that bring people together.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#092C5C]/85 via-[#092C5C]/20 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <span className="inline-block rounded-full bg-[#F5A000] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#092C5C]">
                  {photo.category}
                </span>
                <p className="mt-1.5 text-base font-bold leading-snug">
                  {photo.title}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
