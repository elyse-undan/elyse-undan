import React from 'react';
import { Link } from 'react-router-dom';
import { RevealOnScroll } from '../RevealOnScroll';
import { artCategories } from '../../content/art';

export const Art = () => {
    return (
        <section
            id="art"
            className="min-h-screen px-4 py-20"
            style={{backgroundColor: '#F9F1E6'}}>
            <div className="container mx-auto max-w-7xl">
                <RevealOnScroll>
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{fontFamily: 'Outfit, sans-serif', color: '#000000'}}>
                            Art Gallery
                        </h1>
                        <p className="text-xl max-w-3xl mx-auto" style={{fontFamily: 'Site Serif, serif', color: '#000000'}}>
                            A collection of my artistic works spanning various mediums and styles.
                        </p>
                    </div>
                </RevealOnScroll>

                {/* Square Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {artCategories.map((category) => (
                        <Link 
                            key={category.slug}
                            to={`/art/${category.slug}`}
                            className="group relative aspect-square overflow-hidden rounded-lg lg:cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-105 touch-manipulation block"
                        >
                            {/* Image */}
                            {category.image ? (
                                <img 
                                    src={category.image}
                                    alt={category.title}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-orange-300 to-yellow-200 flex items-center justify-center">
                                    <span className="text-white text-xl font-bold" style={{ fontFamily: 'Outfit' }}>{category.title}</span>
                                </div>
                            )}
                            
                            {/* Dark Overlay with Text (appears on hover) */}
                            <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="text-center text-white p-4">
                                    <h3 className="text-xl md:text-2xl font-bold mb-2" style={{fontFamily: 'Outfit, sans-serif'}}>
                                        {category.title}
                                    </h3>
                                    <p className="text-sm md:text-base opacity-90" style={{fontFamily: 'Site Serif, serif'}}>
                                        {category.medium}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};