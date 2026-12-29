import React from 'react';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { artCategories } from '../content/art';

// The page for one art category. The slug says which category from art.js to show.
export const ArtCategoryPage = ({ slug }) => {
    const category = artCategories.find((category) => category.slug === slug);

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-200 via-pink-200 to-blue-200 pt-20 pb-16">
            <div className="container mx-auto px-4 lg:px-8">
                <RevealOnScroll>
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-5xl lg:text-7xl font-bold mb-8 text-center" style={{ fontFamily: 'Outfit' }}>
                            {category.title}
                        </h1>
                        
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6">
                                    <h2 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Outfit' }}>About This Work</h2>
                                    {category.about.map((paragraph) => (
                                        <p key={paragraph} className="text-lg leading-relaxed mb-4" style={{ fontFamily: 'Site Serif, serif' }}>
                                            {paragraph}
                                        </p>
                                    ))}
                                    <div className="border-t pt-4">
                                        <p className="font-semibold" style={{ fontFamily: 'Outfit' }}>Medium:</p>
                                        <p style={{ fontFamily: 'Site Serif, serif' }}>{category.medium}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex justify-center">
                                {category.image ? (
                                    <img 
                                        src={category.image}
                                        alt={category.title}
                                        className="w-full max-w-md rounded-lg shadow-lg"
                                    />
                                ) : (
                                    <div className="w-full max-w-md h-64 bg-gradient-to-br from-orange-300 to-yellow-200 rounded-lg shadow-lg flex items-center justify-center">
                                        <span className="text-white text-xl font-bold" style={{ fontFamily: 'Outfit' }}>{category.title}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </RevealOnScroll>

                {/* Gallery, only if this category has pieces */}
                {category.pieces?.length > 0 && (
                    <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                        {category.pieces.map((piece) => (
                            <figure key={piece.image}>
                                <img
                                    src={piece.image}
                                    alt={piece.title}
                                    loading="lazy"
                                    className="w-full h-auto rounded-lg shadow-lg"
                                />
                                <figcaption className="mt-3 text-center text-lg text-black" style={{ fontFamily: 'Site Serif, serif' }}>
                                    {piece.title}{piece.year && `, ${piece.year}`}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
