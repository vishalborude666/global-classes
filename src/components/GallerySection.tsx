import typingClass from "@/assets/typing-class.jpg";
import shorthandClass from "@/assets/shorthand-class.jpg";

interface GallerySectionProps {
  data?: Array<{
    title: string;
    description: string;
    src: string | null;
    alt?: string;
  }>;
}

const GallerySection = ({ data }: GallerySectionProps) => {
  const defaultImages = [
    {
      src: typingClass,
      alt: "Students learning professional typing skills in modern computer lab",
      title: "Typing Class in Session",
      description: "Students practicing touch typing techniques"
    },
    {
      src: shorthandClass,
      alt: "Shorthand and stenography training with professional instruction",
      title: "Shorthand Training",
      description: "Learning stenography and rapid note-taking"
    }
  ];

  const galleryImages = data?.map(item => ({
    ...item,
    src: item.src || defaultImages[0]?.src || typingClass,
    alt: item.alt || `${item.title} - Professional training environment`
  })) || defaultImages;

  return (
    <section className="py-20 px-4 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="bg-gradient-accent bg-clip-text text-transparent">Learning Environment</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Modern facilities and professional training environment designed for optimal learning experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {galleryImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-elegant transition-all duration-500">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                  <p className="text-white/90">{image.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-card rounded-full px-6 py-3 shadow-soft">
            <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
            <span className="text-foreground font-medium">Live Classes Available</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;