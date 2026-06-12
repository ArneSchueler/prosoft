interface ServiceCardProps {
  title: string;
  icon: string;
  description: string;
  features: string[];
  imageSrc: string;
  imageAlt: string;
  imagePosition?: 'left' | 'right';
  backgroundColor?: 'low' | 'lowest';
  buttonText?: string;
  onButtonClick?: () => void;
}

export default function ServiceCard({
  title,
  icon,
  description,
  features,
  imageSrc,
  imageAlt,
  imagePosition = 'right',
  backgroundColor = 'low',
  buttonText,
  onButtonClick
}: ServiceCardProps) {
  const bgClass = backgroundColor === 'low' ? 'bg-surface-container-low' : 'bg-surface-container-lowest';
  
  const textContent = (
    <div className={`md:col-span-7 space-y-6 ${imagePosition === 'left' ? 'order-1 md:order-2' : ''}`}>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <h2 className="font-headline-lg text-headline-lg text-on-surface">{title}</h2>
      </div>
      
      <p className="font-body-lg text-on-surface-variant">
        {description}
      </p>
      
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3 text-on-surface">
            <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      {buttonText && (
        <button 
          onClick={onButtonClick}
          className="mt-4 bg-primary text-on-primary px-8 py-4 rounded-lg font-button text-button hover:bg-primary-container transition-all active:scale-95 shadow-md cursor-pointer"
        >
          {buttonText}
        </button>
      )}
    </div>
  );

  const imageContent = (
    <div className={`md:col-span-5 ${imagePosition === 'left' ? 'order-2 md:order-1' : ''}`}>
      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-variant">
        <img
          alt={imageAlt}
          className="w-full h-full object-cover hover:grayscale-0 transition-all duration-700"
          src={imageSrc}
        />
      </div>
    </div>
  );

  return (
    <section
      className={`grid grid-cols-1 md:grid-cols-12 gap-gutter items-center ${bgClass} p-8 md:p-12 rounded-xl border border-outline-variant/30`}
    >
      {imagePosition === 'left' ? (
        <>
          {imageContent}
          {textContent}
        </>
      ) : (
        <>
          {textContent}
          {imageContent}
        </>
      )}
    </section>
  );
}
