import Image from 'next/image'

interface SpecialistCardProps {
  name: string
  role: string
  imageSrc: string
  imageAlt: string
}

export default function SpecialistCard({ name, role, imageSrc, imageAlt }: SpecialistCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-kms-navy/10 bg-white text-center">
      <div className="relative aspect-[4/5] bg-kms-light">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, 320px"
          className="object-cover object-[center_18%]"
        />
      </div>
      <div className="px-6 py-5">
        <h3 className="font-bold text-lg text-kms-navy">{name}</h3>
        <p className="mt-1 text-sm text-gray-500">{role}</p>
      </div>
    </article>
  )
}
