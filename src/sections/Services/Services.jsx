import { useState } from 'react';
import './Services.css';
import ServiceCard from '../../components/services/ServiceCard';
import snowRemoval from '../../assets/snow-removal.jpg';
import mowing from '../../assets/mowing.jpg';
import mulch from '../../assets/mulch.jpeg';
import planting from '../../assets/planting.jpg';
import powerWashing from '../../assets/power-washing.jpeg';
import seasonalCleanup from '../../assets/seasonal-cleanup.jpg';
import concrete from '../../assets/concrete.jpg';
import trashRemoval from '../../assets/trash.jpeg';

export default function Services() {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const services = [
        {
            name: 'Mowing',
            description:
                'We offer reliable mowing that keeps your lawn looking neat, clean, and healthy all season long, with prices starting at just $25.',
            image: mowing,
        },
        {
            name: 'Fresh Mulching',
            description:
                'Instantly boost your curb appeal and protect your garden beds. Fresh mulch not only looks great, but it also helps your plants thrive by locking in vital moisture and keeping troublesome weeds down.',
            image: mulch,
        },
        {
            name: 'Power Washing',
            description:
                "Blast away stubborn dirt, grime, and mildew from your siding, patio, or driveway. We'll restore your home's surfaces safely and efficiently, making everything look brand new again and instantly boosting your curb appeal.",
            image: powerWashing,
        },
        // TODO: add seasonal cleanup image
        {
            name: 'Seasonal Cleanup',
            description:
                "Whether it's clearing debris in the spring, refreshing your yard during the heat of summer, or handling fallen leaves in the autumn, we'll take care of the heavy lifting. We clear away leaves, sticks, and overgrown debris to keep your yard looking spotless and healthy all year long.",
            image: seasonalCleanup,
        },
        // TODO: add higher quality snow removal image
        {
            name: 'Snow Removal',
            description:
                "Don't let winter weather slow you down or keep you out in the cold. We provide reliable snow removal services to keep your driveways, walkways, and sidewalks safe, clear, and accessible all winter long.",
            image: snowRemoval,
        },
        {
            name: 'Trash Removal',
            description:
                "Let us handle the heavy lifting and cleanup chores for you. We'll efficiently haul away and properly dispose of yard waste, junk, and unwanted clutter from your property, leaving your outdoor space clean, open, and beautiful.",
            image: trashRemoval,
        },
        {
            name: 'Concrete',
            description:
                'Enhance your property with durable, high-quality concrete and hardscaping for patios, sidewalks, and driveways. Every project is customized to your expectations, with a variety of colors and finishes to complement your home, including exposed aggregate, broom, stamped, and smooth concrete. Whatever the design, we build to last.',
            image: concrete,
        },
        // TODO: add planting image
        {
            name: 'Planting & Garden Design',
            description:
                "Want new flowers, shrubs, or brand-new garden beds? We'll help bring your outdoor vision to life with expert planting and landscape design. We offer complete flexibility to fit your project. You can provide the plants yourself, or our team can source and supply them for you.",
            image: planting,
        },
    ];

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
            <p className="note">
                * Prices vary depending on the size and scope of the project.
            </p>
        </section>
    );
}
