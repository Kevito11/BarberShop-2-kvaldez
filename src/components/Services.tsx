import { motion } from 'framer-motion';

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1, 
        y: 0,
        transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const }
    })
};

type ServiceItem = { name: string; price: string; description?: string };

const services: ServiceItem[] = [
    { name: 'CORTE ADULTOS', price: '18€' },
    { name: 'CORTE NIÑOS HASTA 13 AÑOS', price: '13€' },
    { name: 'CORTE Y BARBA', price: '27€' },
    { name: 'DECOLORACIÓN', price: '15€' },
    { name: 'COLOR', price: '40€' },
    { name: 'Decoloración', price: '40€' },
    { name: 'Decoloración • matizante blanco 🤍', price: '60€' },
    { name: 'Cejas', price: '3€' },
    { name: 'Ritual de barba con Peeling y Toallas caliente', price: '15€' },
    { name: 'Afeitado completo', price: '15€' }
];

export default function Services() {
    return (
        <section id="servicios" className="section bg-dark">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>NUESTROS SERVICIOS</h2>
                    <p>Experiencia premium en cada detalle</p>
                </motion.div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.name}
                            custom={index}
                            className="service-card"
                            variants={itemVariants}
                            initial="hidden"
                            whileInView="visible"
                            whileHover={{ 
                                scale: 1.03, 
                                y: -5,
                                boxShadow: '0 15px 30px -5px rgba(212, 175, 55, 0.3)',
                                borderColor: 'rgba(212, 175, 55, 0.5)'
                            }}
                            viewport={{ once: true, margin: "-50px" }}
                        >
                            <div className="service-top">
                                <h3 className="service-name">{service.name}</h3>
                                <span className="price service-price">{service.price}</span>
                            </div>
                            {service.description && <p>{service.description}</p>}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
