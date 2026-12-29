import { useState } from "react"
import { intro, education, jobs, skillGroups } from "../../content/about"

// One row of skills that scrolls sideways and pauses when hovered
const SkillWheel = ({ skills, title, direction = "left" }) => {
    const [isPaused, setIsPaused] = useState(false);
    
    const handleMouseEnter = () => {
        setIsPaused(true);
    };
    
    const handleMouseLeave = () => {
        setIsPaused(false);
    };
    
    const animationClass = direction === "left" ? "animate-scroll-left" : "animate-scroll-right";
    
    // Show single set when paused, triple set when animating
    const displaySkills = isPaused ? skills : [...skills, ...skills, ...skills];
    
    return (
        <div className="overflow-hidden">
            <h3 className="text-2xl font-bold mb-6 text-center text-black" style={{fontFamily: 'Outfit, sans-serif'}}> {title} </h3>
            <div 
                className="relative" 
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <div 
                    className={`flex space-x-4 ${isPaused ? 'animation-paused' : animationClass}`}
                    style={{
                        justifyContent: isPaused ? 'center' : undefined,
                        transition: 'all 0.3s ease-out'
                    }}
                >
                    {displaySkills.map((tech, index) => (
                        <span 
                            key={isPaused ? tech : index}
                            className="bg-gray-100 text-black py-3 px-6 rounded-full text-lg font-medium whitespace-nowrap skill-item flex-shrink-0 border border-gray-200 select-none"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

// One job on the timeline. The card sits on the left or right of the line.
const JobCard = ({ job, onLeft, isLast }) => {
    const card = (
        <div className="bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-black mb-2" style={{fontFamily: 'Outfit, sans-serif'}}>
                {job.title}
            </h3>
            <p className="text-black/70 mb-3" style={{fontFamily: 'Site Serif, serif'}}>
                {job.place} • {job.dates}
            </p>
            <p className="text-black" style={{fontFamily: 'Site Serif, serif'}}>
                {job.description}
            </p>
        </div>
    );

    return (
        <div className={`relative flex items-center${isLast ? '' : ' mb-12'}`}>
            {onLeft ? <div className="w-1/2 pr-8">{card}</div> : <div className="w-1/2"></div>}
            {/* Dot on the timeline */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full border-4 border-white"></div>
            {onLeft ? <div className="w-1/2"></div> : <div className="w-1/2 pl-8">{card}</div>}
        </div>
    );
};

export const About = () => {
    return <section id="about">
        {/* About Section - Image Left, Text Right, Beige Background */}
        <div className="py-20" style={{background: '#F9F1E6'}}>
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Profile Image */}
                    <div className="w-full lg:w-1/3">
                        <img 
                            src="/elyse-undan/images/profile-photo.jpg" 
                            alt="Elyse Undan" 
                            className="w-full h-auto rounded-2xl object-cover"
                            onError={(e) => {
                                e.target.src = "https://via.placeholder.com/800x800/2196F3/ffffff?text=ElyseUndan";
                                console.log("Image failed to load, using placeholder");
                            }}
                            onLoad={() => console.log("Image loaded successfully")}
                        />
                    </div>

                    {/* About Content */}
                    <div className="w-full lg:w-2/3">
                        <h1 className="text-4xl lg:text-5xl font-bold mb-8" style={{fontFamily: 'Outfit, sans-serif', color: '#000000'}}>
                            About
                        </h1>
                        <div className="space-y-6">
                            {intro.map((paragraph) => (
                                <p key={paragraph} style={{fontFamily: 'Site Serif, serif', color: '#000000'}} className="text-lg leading-relaxed">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>

            {/* Education Section - Orange Background */}
            <div className="py-20" style={{background: 'linear-gradient(135deg, #FFB74D 0%, #FF9800 100%)'}}>
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-8" style={{fontFamily: 'Outfit, sans-serif'}}>
                        Education
                    </h2>
                    <div className="bg-white rounded-2xl p-8 shadow-lg">
                        <h3 className="text-2xl font-bold text-black mb-4" style={{fontFamily: 'Outfit, sans-serif'}}>
                            {education.school}
                        </h3>
                        <div className="space-y-3 text-black">
                            <p style={{fontFamily: 'Site Serif, serif'}} className="text-lg">
                                <strong>{education.degree}</strong> - {education.dates}
                            </p>
                            <p style={{fontFamily: 'Site Serif, serif'}} className="text-lg">
                                <strong>{education.minor}</strong>
                            </p>
                            <p style={{fontFamily: 'Site Serif, serif'}} className="text-base">
                                <strong>Relevant Coursework:</strong> {education.coursework.join(', ')}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Work Experience Section - Timeline Layout */}
            <div className="py-20" style={{background: '#ffffff'}}>
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-black mb-12 text-center" style={{fontFamily: 'Outfit, sans-serif'}}>
                        Work Experience
                    </h2>
                    
                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-1/2 transform -translate-x-0.5 w-1 bg-gray-300 h-full"></div>
                        
                        {jobs.map((job, index) => (
                            <JobCard
                                key={`${job.title} ${job.place}`}
                                job={job}
                                onLeft={index % 2 === 0}
                                isLast={index === jobs.length - 1}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Skills Section */}
            <div className="py-20" style={{background: '#ffffff'}}>
                <div className="max-w-6xl mx-auto px-4">
                    <div className="bg-gray-50 rounded-xl p-8 border-gray-200 border hover:-translate-y-1 transition-all">
                        <h2 className="text-3xl font-bold mb-8 text-center text-black" style={{fontFamily: 'Outfit, sans-serif'}}> Skills </h2>
                        
                        {/* Skills Scrolling Wheels */}
                        <div className="space-y-12">
                            {skillGroups.map((group, index) => (
                                <SkillWheel
                                    key={group.title}
                                    title={group.title}
                                    skills={group.skills}
                                    direction={index % 2 === 0 ? "left" : "right"}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
    </section>
};
