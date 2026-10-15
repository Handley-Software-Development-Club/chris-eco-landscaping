import { useState } from 'react';
import './Services.css';
import ServiceCard from '../../components/services/ServiceCard';
import gutterCleaning from '../../assets/gutter-cleaning.jpg';
import mowing from '../../assets/mowing.jpg';
import mulch from '../../assets/mulch.jpg';
import planting from '../../assets/planting.jpg';
import powerWashing from '../../assets/power-washing.jpg';
import seasonalCleanup from '../../assets/seasonal-cleanup.jpg';
import treeTrimming from '../../assets/tree-trimming.jpg';

export default function Services() {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const services = [
        {
            name: 'Mowing',
            description:
                'Reliable mowing that keeps your lawn looking neat, clean, and healthy all season long.',
            image: mowing,
        },
        {
            name: 'Mulch',
            description:
                'Fresh mulch not only looks great, it helps your plants thrive by locking in moisture and keeping weeds down.',
            image: mulch,
        },
        {
            name: 'Power Washing',
            description:
                "We'll blast away dirt, grime, and mildew from your siding, patio, or driveway — making everything look like new again.",
            image: powerWashing,
        },
        {
            name: 'Seasonal Cleanup',
            description:
                "Whether it's spring or fall, we'll handle the leaves, sticks, and debris so your yard's ready for what's next.",
            image: seasonalCleanup,
        },
        {
            name: 'Gutter Cleaning',
            description:
                "Clogged gutters? We'll clear them out so rainwater flows like it should — no mess, no stress.",
            image: gutterCleaning,
        },
        {
            name: 'Tree Trimming',
            description:
                "We'll safely trim back overgrown or dead branches to keep your trees healthy and your yard looking sharp.",
            image: treeTrimming,
        },
        {
            name: 'Planting',
            description:
                "Want new flowers, shrubs, or garden beds? We'll help bring your outdoor vision to life with expert planting.",
            image: planting,
        },
    ];

    console.log(selectedIndex);

    return (
        <section className="secondary services" id="services">
            <h1>Services</h1>
            <div className="service-container">
                {services.map((service, i) => (
                    <ServiceCard
                        name={service.name}
                        description={service.description}
                        image={service.image}
                        selected={selectedIndex === i}
                        onHover={() => setSelectedIndex(i)}
                    />
                ))}
            </div>
        </section>
    );
}
