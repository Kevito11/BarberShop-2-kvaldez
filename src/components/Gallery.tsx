import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import heroBg from '../assets/hero_bg.png';
import galleryDataRaw from '../data/galleryData.json';

type MediaItem = { type: 'image' | 'video'; src: string; };
type GalleryEntry = { name: string; media: MediaItem[]; };

const defaultData: GalleryEntry[] = [
    { name: 'Burst Taper', media: [{ type: 'image', src: heroBg }] },
    { name: 'Jelly Roll', media: [{ type: 'image', src: heroBg }] },
    { name: 'Slicked', media: [{ type: 'image', src: heroBg }] },
    { name: '4am Fade', media: [{ type: 'image', src: heroBg }] },
    { name: 'Blurry Fade', media: [{ type: 'image', src: heroBg }] },
    { name: 'Boomerang', media: [{ type: 'image', src: heroBg }] }
];

const galleryItems: GalleryEntry[] = galleryDataRaw.length > 0 ? (galleryDataRaw as GalleryEntry[]) : defaultData;

function GalleryItemComponent({ item, index, setSelectedId }: { item: GalleryEntry, index: number, setSelectedId: (id: number) => void }) {
    const [mediaIndex, setMediaIndex] = useState(0);

    const nextMedia = (e: React.MouseEvent) => {
        e.stopPropagation();
        setMediaIndex((prev) => (prev + 1) % item.media.length);
    };

    const prevMedia = (e: React.MouseEvent) => {
        e.stopPropagation();
        setMediaIndex((prev) => (prev - 1 + item.media.length) % item.media.length);
    };



    return (
        <motion.div
            layoutId={`img-${index}`}
            className={`gallery-item ${index === 0 || index === 5 ? 'gallery-item-large' : ''}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            onClick={() => setSelectedId(index)}
        >
            <motion.div 
                className="carousel-track" 
                style={{ display: 'flex', width: '100%', height: '100%' }}
                animate={{ x: `-${mediaIndex * 100}%` }}
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            >
                {item.media.map((media, i) => (
                    <div key={i} style={{ flex: '0 0 100%', width: '100%', height: '100%', overflow: 'hidden' }}>
                        {media.type === 'video' ? (
                            <video src={media.src} autoPlay muted loop playsInline className="gallery-media" />
                        ) : (
                            <img src={media.src} alt={item.name} className="gallery-media" />
                        )}
                    </div>
                ))}
            </motion.div>

            {item.media.length > 1 && (
                <>
                    <button className="carousel-control prev" onClick={prevMedia}>
                        <FaChevronLeft />
                    </button>
                    <button className="carousel-control next" onClick={nextMedia}>
                        <FaChevronRight />
                    </button>
                    <div className="carousel-dots">
                        {item.media.map((_, i) => (
                            <span key={i} className={`dot ${i === mediaIndex ? 'active' : ''}`} />
                        ))}
                    </div>
                </>
            )}
        </motion.div>
    );
}

function LightboxContent({ item, onClose, selectedId }: { item: GalleryEntry, onClose: () => void, selectedId: number }) {
    const [mediaIndex, setMediaIndex] = useState(0);

    const nextMedia = (e: React.MouseEvent) => {
        e.stopPropagation();
        setMediaIndex((prev) => (prev + 1) % item.media.length);
    };

    const prevMedia = (e: React.MouseEvent) => {
        e.stopPropagation();
        setMediaIndex((prev) => (prev - 1 + item.media.length) % item.media.length);
    };



    return (
        <motion.div
            layoutId={`img-${selectedId}`}
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
            style={{ width: '90vw', height: '80vh', maxWidth: '1000px' }}
        >
            <button className="lightbox-close" onClick={onClose}>
                <FaTimes />
            </button>
            
            <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '4px', position: 'relative' }}>
                <motion.div 
                    className="carousel-track" 
                    style={{ display: 'flex', width: '100%', height: '100%' }}
                    animate={{ x: `-${mediaIndex * 100}%` }}
                    transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                >
                    {item.media.map((media, i) => (
                        <div key={i} style={{ flex: '0 0 100%', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            {media.type === 'video' ? (
                                <video src={media.src} autoPlay muted playsInline controls className="lightbox-media" />
                            ) : (
                                <img src={media.src} alt={item.name} className="lightbox-media" style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
                            )}
                        </div>
                    ))}
                </motion.div>
            </div>

            {item.media.length > 1 && (
                <>
                    <button className="carousel-control l-prev" onClick={prevMedia}>
                        <FaChevronLeft />
                    </button>
                    <button className="carousel-control l-next" onClick={nextMedia}>
                        <FaChevronRight />
                    </button>
                    <div className="carousel-dots l-dots">
                        {item.media.map((_, i) => (
                            <span key={i} className={`dot ${i === mediaIndex ? 'active' : ''}`} />
                        ))}
                    </div>
                </>
            )}
        </motion.div>
    );
}

export default function Gallery() {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    return (
        <section id="galeria" className="section bg-dark">
            <div className="container" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>GALERÍA</h2>
                    <p>Nuestra atmósfera y resultados</p>
                </motion.div>

                <div className="gallery-grid">
                    {galleryItems.map((item, index) => (
                        <GalleryItemComponent key={index} item={item} index={index} setSelectedId={setSelectedId} />
                    ))}
                </div>

                <AnimatePresence>
                    {selectedId !== null && (
                        <motion.div
                            className="lightbox-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedId(null)}
                        >
                            <LightboxContent 
                                item={galleryItems[selectedId]} 
                                onClose={() => setSelectedId(null)} 
                                selectedId={selectedId} 
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
