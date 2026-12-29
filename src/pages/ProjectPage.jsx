import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ProjectLinks } from '../components/ProjectLinks';
import { projects } from '../content/projects';

// The page for one project. The slug says which project from projects.js to show.
export const ProjectPage = ({ slug }) => {
    const project = projects.find((project) => project.slug === slug);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    // Handle smooth scrolling to sections
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // Add smooth scrolling behavior
    useEffect(() => {
        // Enable smooth scrolling for the entire document
        document.documentElement.style.scrollBehavior = 'smooth';
        
        return () => {
            document.documentElement.style.scrollBehavior = 'auto';
        };
    }, []);

    return (
        <>
            {/* Floating Sidebar - Hidden on mobile */}
            <div className={`hidden md:block fixed top-1/2 right-0 transform -translate-y-1/2 z-[60] transition-all duration-300 ${sidebarOpen ? 'translate-x-0' : 'translate-x-64'}`}>
                {/* Toggle Button */}
                <button
                    onClick={toggleSidebar}
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-full bg-black/70 hover:bg-black/90 active:bg-black text-white p-4 rounded-l-lg transition-all duration-300 touch-manipulation"
                >
                    <svg 
                        className={`w-5 h-5 transition-transform duration-300 ${sidebarOpen ? 'rotate-0' : 'rotate-180'}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* Sidebar Content */}
                <div className="bg-white/60 backdrop-blur-sm border-l border-gray-200 shadow-xl p-6 w-64 h-auto">
                    <h4 className="font-semibold mb-6 text-gray-800" style={{ fontFamily: 'Outfit' }}>
                        Project Sections
                    </h4>
                    <div className="space-y-4">
                        <button onClick={() => scrollToSection('overview')} className="block w-full text-left text-gray-700 hover:text-black active:text-black transition-colors py-2 touch-manipulation" style={{ fontFamily: 'Site Serif, serif' }}>
                            Overview
                        </button>
                        {project.embed && (
                            <button onClick={() => scrollToSection('presentation')} className="block w-full text-left text-gray-700 hover:text-black active:text-black transition-colors py-2 touch-manipulation" style={{ fontFamily: 'Site Serif, serif' }}>
                                {project.embed.menuLabel}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="min-h-screen bg-white">

            {/* Header Section */}
            <div className="px-4 py-16 lg:py-24" style={{backgroundColor: project.headerColor}}>
                <div className="container mx-auto max-w-6xl">
                    {/* Back Arrow */}
                    <Link to="/work" className="inline-flex items-center justify-center w-12 h-12 md:w-12 md:h-12 sm:w-14 sm:h-14 rounded-full border-2 border-black mb-8 hover:bg-black hover:text-white active:bg-black active:text-white transition-colors group touch-manipulation">
                        <svg 
                            className="w-6 h-6 text-black group-hover:text-white" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    
                    <h1 className="text-4xl lg:text-6xl font-bold mb-4 text-black" style={{ fontFamily: 'Outfit' }}>
                        {project.title}
                    </h1>
                    <p className="text-xl lg:text-2xl text-black/80 mb-6" style={{ fontFamily: 'Site Serif, serif' }}>
                        {project.tagline}
                    </p>
                    {/* Buttons, only if this project has links */}
                    {project.links && <ProjectLinks links={project.links} />}
                </div>
            </div>

            {/* Content Section */}
            <div className="container mx-auto max-w-6xl px-4 py-16">
                {/* Overview Section */}
                <section id="overview" className="py-8 mb-16">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {/* Team Section */}
                            <div>
                                <h4 className="text-lg font-bold mb-4 text-black" style={{ fontFamily: 'Outfit' }}>
                                    TEAM
                                </h4>
                                <div className="space-y-2">
                                    {project.team.map((name) => (
                                        <p key={name} className="text-gray-800" style={{ fontFamily: 'Site Serif, serif' }}>
                                            {name}
                                        </p>
                                    ))}
                                </div>
                            </div>

                            {/* Duration Section */}
                            <div>
                                <h4 className="text-lg font-bold mb-4 text-black" style={{ fontFamily: 'Outfit' }}>
                                    DURATION
                                </h4>
                                <p className="text-gray-800" style={{ fontFamily: 'Site Serif, serif' }}>
                                    {project.duration}
                                </p>
                            </div>

                            {/* What I Did Section */}
                            <div>
                                <h4 className="text-lg font-bold mb-4 text-black" style={{ fontFamily: 'Outfit' }}>
                                    WHAT I DID
                                </h4>
                                <p className="text-gray-800 leading-relaxed" style={{ fontFamily: 'Site Serif, serif' }}>
                                    {project.role}
                                </p>
                            </div>

                            {/* Skills Section */}
                            <div>
                                <h4 className="text-lg font-bold mb-4 text-black" style={{ fontFamily: 'Outfit' }}>
                                    SKILLS
                                </h4>
                                <p className="text-gray-800" style={{ fontFamily: 'Site Serif, serif' }}>
                                    {project.skills}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Presentation or video, only if this project has one */}
                {project.embed && (
                    <section id="presentation" className="py-8 mb-16">
                        <h3 className="text-3xl font-bold mb-8 text-black text-center" style={{ fontFamily: 'Outfit' }}>
                            {project.embed.heading}
                        </h3>
                        <div className="w-full flex justify-center">
                            <div className={`relative w-full ${project.embed.size === 'medium' ? 'max-w-4xl' : 'max-w-5xl'} bg-gray-100 rounded-xl overflow-hidden shadow-2xl`} style={{backgroundColor: project.embed.backgroundColor, paddingBottom: '56.25%'}}>
                                <iframe 
                                    src={project.embed.url}
                                    className="absolute top-0 left-0 w-full h-full border-0"
                                    allowFullScreen={true}
                                    title={project.embed.title}
                                    allow={project.embed.allow}
                                />
                            </div>
                        </div>
                    </section>
                )}
            </div>
            </div>
        </>
    );
};