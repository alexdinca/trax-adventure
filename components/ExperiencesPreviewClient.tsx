'use client';
import React from 'react';
import Link from 'next/link';
import { useAptabase } from '@aptabase/react';
import { Container } from './ui/Container';
import { Headline, Body, MonoLabel } from './ui/Typography';

interface PreviewCard {
  name: string;
  date: string;
  location: string;
  description: string;
  route: string;
  isComingSoon: boolean;
  /** Announced, then pulled, with no new date. Colours the date line. */
  postponed?: boolean;
}

const experiences: PreviewCard[] = [
  { name: 'Dobrogea Calling', date: '1st – 3rd May', location: 'RO', description: '650km across ancient terrain', route: '/dobrogea-calling', isComingSoon: false },
  { name: 'Out There', date: '14th – 16th August', location: 'RO', description: 'Self-supported riding and remote camping', route: '/out-there', isComingSoon: false },
  // Postponed 31 Jul 2026. The date is replaced rather than struck here: this
  // card is three lines on the home page and has no room to explain itself.
  { name: 'Carpathian Ridge', date: 'Postponed · To be rescheduled', location: 'RO', description: 'Technical mountain riding', route: '/carpathian-ridge', isComingSoon: false, postponed: true },
  { name: 'The Ground', date: '14th November', location: 'RO', description: 'One year anniversary gathering', route: '/the-ground', isComingSoon: false },
  { name: 'The Long Way In', date: '5 Days / Advanced', location: 'RO', description: '1370km across ACT Romania', route: '/long-way-in', isComingSoon: false },
];

export function ExperiencesPreviewClient() {
  const { trackEvent } = useAptabase();

  const handleExperienceClick = (experienceName: string) => {
    trackEvent('experience_card_click', {
      experience: experienceName.toLowerCase().replace(/ /g, '_'),
      source: 'experiences_preview',
      timestamp: new Date().toISOString(),
    });
  };

  const handleViewAllClick = () => {
    trackEvent('view_all_experiences_click', {
      source: 'experiences_preview',
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <Container>
      <div className="border-t border-trax-grey/20 pt-24">
        <div className="mb-12">
          <MonoLabel className="mb-6 block">Open Conditions</MonoLabel>
          <Headline className="mb-6 max-w-2xl">
            Terrain leads. <span className="text-trax-ochre">Riders adapt.</span>
          </Headline>
          <Body className="max-w-2xl mb-12">
            Five experiences across Romania. A progression system, not a menu. Small groups, shared responsibility.
          </Body>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {experiences.map((exp) =>
            exp.isComingSoon ? (
              <div
                key={exp.route}
                className="border border-trax-grey/20 p-6 transition-all duration-500 opacity-50 cursor-not-allowed"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-sans text-lg text-trax-white">{exp.name}</h3>
                  <MonoLabel className="text-xs">{exp.location}</MonoLabel>
                </div>
                <p className="font-mono text-xs text-trax-ash mb-3 uppercase tracking-widest">{exp.date}</p>
                <p className="font-body text-trax-ash text-sm mb-6">{exp.description}</p>
                <span className="font-mono text-xs text-trax-ash uppercase tracking-widest">Loading details...</span>
              </div>
            ) : (
              <Link
                key={exp.route}
                href={exp.route}
                onClick={() => handleExperienceClick(exp.name)}
                className="group border border-trax-grey/20 p-6 transition-all duration-500 hover:border-trax-red hover:bg-trax-red/5"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-sans text-lg text-trax-white group-hover:text-trax-ochre transition-colors">{exp.name}</h3>
                  <MonoLabel className="text-xs">{exp.location}</MonoLabel>
                </div>
                <p
                  className={`font-mono text-xs mb-3 uppercase tracking-widest ${
                    exp.postponed ? 'text-trax-ochre' : 'text-trax-ash'
                  }`}
                >
                  {exp.date}
                </p>
                <p className="font-body text-trax-ash group-hover:text-trax-white transition-colors text-sm">{exp.description}</p>
                <span className="font-mono text-xs text-trax-ochre uppercase tracking-widest group-hover:text-trax-white transition-colors inline-block mt-4">
                  Explore →
                </span>
              </Link>
            )
          )}
        </div>

        <Link
          href="/experiences"
          onClick={handleViewAllClick}
          className="inline-flex items-center gap-2 font-mono text-sm text-trax-white border-b border-trax-white/30 hover:border-trax-red hover:text-trax-ochre transition-colors pb-1"
        >
          View all experiences
          <span>→</span>
        </Link>
      </div>
    </Container>
  );
}
