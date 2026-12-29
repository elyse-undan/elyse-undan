import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../../content/projects';

// These turn the settings in projects.js into styling classes.
// Keep each class name written out in full so Tailwind can find it.
const imageSizes = {
    medium: 'max-w-sm max-h-80',
    large: 'max-w-md max-h-96',
};

const imageHovers = {
    grow: 'hover:scale-105 active:scale-105',
    'tilt-left': 'hover:-rotate-1 active:-rotate-1',
    'tilt-right': 'hover:rotate-2 active:rotate-2',
};

const shadows = {
    wide: 'bottom-4 w-40 h-8',
    small: 'bottom-8 w-32 h-6',
};

// One project card. On large screens, the text sits on one side and the image on the other.
const ProjectCard = ({ project, imageOnRight }) => {
    // Use the usual look unless the project asks for something different
    const imageSize = imageSizes[project.imageSize ?? 'medium'];
    const imageHover = imageHovers[project.imageHover ?? 'grow'];
    const shadow = shadows[project.shadow ?? 'wide'];

    return (
        <div className="relative w-full overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 relative">
                <div className={`flex flex-col ${imageOnRight ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center`}>
                    {/* Text */}
                    <div className="lg:w-1/2 p-4 lg:p-8 z-10 mb-4 lg:mb-0">
                        <h3 className="text-2xl lg:text-3xl font-bold mb-4" style={{fontFamily: 'Outfit, sans-serif', color: '#000'}}>
                            {project.title}
                        </h3>
                        <p className="text-base lg:text-lg mb-6 leading-relaxed text-gray-700">
                            {project.summary}
                        </p>
                        <Link to={`/work/${project.slug}`} className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 active:bg-gray-800 transition-colors inline-block touch-manipulation" style={{fontFamily: 'Outfit, sans-serif'}}>
                            Learn More
                        </Link>
                    </div>
                </div>
            </div>
            {/* Colored container extending to the edge of the screen, with the image inside */}
            <div className={`project-container lg:absolute lg:top-0 ${imageOnRight ? 'lg:right-0' : 'lg:left-0'} lg:h-full ${imageOnRight ? 'rounded-l-3xl' : 'rounded-r-3xl'} flex items-center justify-center p-8 lg:p-12`}
                 style={{backgroundColor: project.cardColor}}>
                {/* Shadow beneath the image */}
                <div className={`absolute ${shadow} bg-black/15 rounded-full blur-md`}></div>
                <img 
                    src={project.image} 
                    alt={project.title}
                    className={`w-full h-full ${imageSize} object-contain transition-transform duration-300 ${imageHover} touch-manipulation`}
                />
            </div>
        </div>
    );
};

export const Projects = () => {
    return <>
        <style jsx>{`
            .project-container {
                width: 100%;
            }
            @media (min-width: 1024px) {
                .project-container {
                    width: calc(50vw);
                }
            }
        `}</style>
        <section 
    id="work" 
    className="py-16 sm:py-20"
    style={{backgroundColor: '#ffffff'}}>
        <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl sm:text-4xl font-bold mb-16 text-center" style={{fontFamily: 'Outfit, sans-serif', color: 'var(--text-hero)'}}>
                My Work
            </h2>
        </div>
                
        <div className="space-y-16">
            {projects.map((project, index) => (
                <ProjectCard
                    key={project.slug}
                    project={project}
                    imageOnRight={index % 2 === 0}
                />
            ))}
        </div>
    </section>
    </>
}
