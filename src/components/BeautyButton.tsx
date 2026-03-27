import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSpa } from 'react-icons/fa';

export default function BeautyButton() {
    const [isHovered, setIsHovered] = useState(false);
    const timerRef = useRef<number | null>(null);

    // Limpieza de timer on unmount
    useEffect(() => {
        return () => {
            if (timerRef.current) window.clearTimeout(timerRef.current);
        };
    }, []);

    const handleStart = () => {
        timerRef.current = window.setTimeout(() => {
            setIsHovered(true);
        }, 1000); // Retardo de 1 segundo ("unos segundos presionado")
    };

    const handleEnd = () => {
        if (timerRef.current) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        // No cerramos inmediatamente si ya está abierto para dar tiempo a leer, 
        // o podemos cerrarlo después de unos instantes (o inmediatamente). 
        // Si el usuario deja de presionar, mejor que se quede un par de segundos y luego desaparezca, o desaparece de inmediato.
        // Lo pondré que desaparezca tras un pequeño momento para que dé tiempo a leer tras soltar en móvil, o inmediato si es hover out.
        setIsHovered(false); 
    };

    return (
        <div 
            className="beauty-button-container"
            onMouseEnter={handleStart}
            onMouseLeave={handleEnd}
            onTouchStart={handleStart}
            onTouchEnd={() => {
                // En móviles, si levanta el dedo cancelamos el timer (evita accion accidental), 
                // Pero si ya se mostró, lo dejamos 3 segundos visible para que se pueda leer al quitar el dedo.
                if (timerRef.current) {
                    window.clearTimeout(timerRef.current);
                    timerRef.current = null;
                }
                if (isHovered) {
                    setTimeout(() => setIsHovered(false), 3000);
                }
            }}
            onTouchMove={handleEnd}
            onContextMenu={(e) => {
                // Previene el menú flotante "Copiar vínculo" original de móvil al presionar prolongado
                e.preventDefault();
            }}
        >
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        className="beauty-popover"
                        initial={{ opacity: 0, scale: 0.8, x: -10 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.8, x: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <p style={{ margin: 0, fontSize: '0.95rem', color: '#121212', fontWeight: 500 }}>
                            <strong style={{ color: '#E1306C', display: 'block', marginBottom: '4px' }}>TIGRE BEAUTY CONCEPT</strong>
                            ¿Buscas estética femenina? Visita nuestro espacio exclusivo enfocado en el cuidado y limpieza de las uñas para mujeres.
                        </p>
                        <div className="beauty-arrow"></div>
                    </motion.div>
                )}
            </AnimatePresence>

            <a 
                href="https://www.instagram.com/tigrebeautyconcept" 
                target="_blank" 
                rel="noreferrer"
                className="help-button beauty-btn"
                aria-label="Tigre Beauty Concept"
            >
                <FaSpa />
            </a>
        </div>
    );
}
