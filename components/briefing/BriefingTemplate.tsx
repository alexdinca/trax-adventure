'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Band } from '@/components/ui/Band';
import { FactGrid } from '@/components/ui/FactGrid';
import { LevelBadge, type Difficulty } from '@/components/ui/LevelBadge';
import { BulletList } from '@/components/ui/BulletList';
import { Headline, Body, Label } from '@/components/ui/Typography';
import { rich } from '@/lib/i18n';
import type { Briefing } from '@/lib/briefings/types';
import type { EditionStatus } from '@/lib/briefings/status';
import { RouteBlock, type RouteMapProps, type RouteNumbers } from './RouteBlock';
import { PackingChecklist } from './PackingChecklist';

/**
 * The briefing template (docs/briefing-redesign-plan.md §7). Same order for
 * every briefing; sections without data are left out. Built for a phone on the
 * road: light reading bands, 48–56px controls, a sticky section index, a Today
 * card while the edition runs, and no motion.
 */

interface Props {
  briefing: Briefing;
  status: EditionStatus;
  level?: Difficulty;
  route: RouteNumbers;
  RouteMap: React.ComponentType<RouteMapProps>;
}

type Section = { id: string; nav: string };

function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <>
      <Label className="mb-4 block">{label}</Label>
      <Headline className="mb-6">{title}</Headline>
    </>
  );
}

function Paras({ paras }: { paras: string[] }) {
  return <>{paras.map((p, i) => <Body key={i} className={i < paras.length - 1 ? 'mb-5' : ''}>{rich(p)}</Body>)}</>;
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return <Image src={src} alt={alt} width={600} height={800} sizes="(min-width: 768px) 45vw, 100vw" className="w-full h-[380px] md:h-[560px] object-cover print:hidden" />;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const update = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 160) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [ids]);
  return active;
}

function statusLine(b: Briefing, s: EditionStatus) {
  if (s.phase === 'before') return `Starts in ${s.daysToGo} day${s.daysToGo === 1 ? '' : 's'}`;
  if (s.phase === 'during') {
    const day = b.route.days.find((d) => d.day === s.dayNumber);
    return `Day ${s.dayNumber} of ${s.totalDays}${day ? ` · today: ${day.title}` : ''}`;
  }
  return 'This edition is over';
}

export function BriefingTemplate({ briefing: b, status, level, route, RouteMap }: Props) {
  const sections: Section[] = [
    ...(status.phase === 'during' ? [{ id: 'today', nav: 'Today' }] : []),
    { id: 'read-first', nav: 'Read first' },
    { id: 'route', nav: 'Route' },
    ...(b.fuel ? [{ id: 'fuel', nav: 'Fuel' }] : []),
    ...(b.sleep ? [{ id: 'sleep', nav: 'Sleep' }] : []),
    ...(b.bike ? [{ id: 'bike', nav: 'Bike' }] : []),
    ...(b.pack ? [{ id: 'pack', nav: 'Pack' }] : []),
    ...(b.rules ? [{ id: 'rules', nav: 'Rules' }] : []),
    ...(b.emergency ? [{ id: 'emergency', nav: 'Emergency' }] : []),
  ];
  const active = useActiveSection(sections.map((s) => s.id));

  const today = status.phase === 'during' ? b.route.days.find((d) => d.day === status.dayNumber) : undefined;
  const tonight = status.phase === 'during' ? b.sleep?.nights[(status.dayNumber ?? 1) - 1] : undefined;

  return (
    // Plex Sans for the body here too (the old briefings ran on Inter).
    <div className="relative bg-trax-ink" style={{ ['--font-body-face' as string]: 'var(--font-plex-sans)' }}>
      {/* Header: wordmark and what this page is. Briefings have no site menu. */}
      <div className="sticky top-0 z-50 bg-trax-ink border-b border-trax-bone/15 print:static">
        <div className="max-w-[1200px] mx-auto px-4 md:px-12 h-16 flex items-center justify-between">
          <Link href="/" aria-label="TRAX home" className="inline-flex items-center min-h-[48px] font-sans font-bold text-2xl tracking-[0.2em] text-trax-bone">TRAX</Link>
          <span className="font-sans font-semibold text-[15px] uppercase tracking-[0.06em] text-trax-ochre">Briefing</span>
        </div>
        {/* Section index: jump to any part of a long page (plan §6). */}
        <nav aria-label="Briefing sections" className="border-t border-trax-bone/15 print:hidden">
          <ul className="max-w-[1200px] mx-auto px-2 md:px-10 flex gap-1 overflow-x-auto">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? 'true' : undefined}
                  className={`flex items-center min-h-[48px] px-3 font-sans text-base font-semibold underline-offset-[10px] decoration-2 ${
                    active === s.id ? 'text-trax-bone underline decoration-trax-ochre' : 'text-trax-ash hover:text-trax-bone'}`}
                >
                  {s.nav}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative w-full min-h-[60vh] md:min-h-[70vh] flex flex-col justify-end pt-24 pb-12 md:pb-16 text-trax-bone">
        <div className="absolute inset-0 z-0 print:hidden">
          <Image src={b.hero.src} alt={b.hero.alt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-full md:h-[75%] bg-gradient-to-t from-trax-ink via-trax-ink/85 to-trax-ink/0" />
        </div>
        <Container className="relative z-10">
          <Label className="mb-3 block">{b.hero.kicker}</Label>
          <h1 className="font-sans font-semibold text-[40px] md:text-[64px] leading-[1.05]">{b.name}</h1>
          <p className="font-body text-lg md:text-xl leading-snug mt-3 max-w-[44ch]">{b.hero.line}</p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-5">
            <span className="inline-block border-2 border-trax-bone px-3 py-1 font-sans text-lg md:text-xl font-semibold">{statusLine(b, status)}</span>
            {level && <LevelBadge level={level} className="!text-[18px]" />}
          </p>
          <p className="font-body text-base text-trax-ash mt-5">{b.hero.confidential}</p>
        </Container>
      </section>

      {/* Today, only while the edition runs */}
      {today && (
        <Band tone="bone" id="today" className="scroll-mt-32">
          <Container>
            <Label className="mb-3 block">Today · Day {today.day}</Label>
            <Headline className="mb-6">{today.title}</Headline>
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 mb-8">
              <div className="border-t-2 border-trax-ink pt-3"><dt><Label>Distance</Label></dt><dd className="font-sans text-[22px] font-semibold mt-1">{route.distanceKm[today.day]} km</dd></div>
              <div className="border-t-2 border-trax-ink pt-3"><dt><Label>High point</Label></dt><dd className="font-sans text-[22px] font-semibold mt-1">{route.elevStats[today.day]?.max} m</dd></div>
              {tonight && <div className="border-t-2 border-trax-ink pt-3 col-span-2"><dt><Label>Tonight</Label></dt><dd className="font-sans text-[22px] font-semibold mt-1">{tonight.where}</dd><dd className="font-body text-base text-trax-stone mt-1">{tonight.type}</dd></div>}
            </dl>
            <div className="flex flex-col sm:flex-row gap-3">
              {today.gpxFile && (
                <a href={`/assets/gpx/${today.gpxFile}`} download className="inline-flex items-center justify-center min-h-[56px] px-6 bg-trax-burgundy text-trax-bone font-sans text-lg font-semibold hover:bg-trax-burgundy-hi">
                  Download today&apos;s GPX
                </a>
              )}
              <a href="#route" className="inline-flex items-center justify-center min-h-[56px] px-6 border-2 border-trax-ink font-sans text-lg font-semibold hover:bg-trax-ink hover:text-trax-bone">
                Route and notes
              </a>
            </div>
          </Container>
        </Band>
      )}

      {/* Read this first + key facts */}
      <Band tone="paper" id="read-first" className="scroll-mt-32">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <SectionHead label={b.readFirst.label} title={b.readFirst.title} />
              <Paras paras={b.readFirst.paras} />
            </div>
            {b.readFirst.photo && <Photo {...b.readFirst.photo} />}
          </div>
          <div className="mt-14">
            <h2 className="sr-only">Key facts</h2>
            <FactGrid items={b.facts} />
          </div>
        </Container>
      </Band>

      {/* Route */}
      <Band tone="paper" id="route" className="!pt-0 scroll-mt-32">
        <Container>
          <div className="border-t border-trax-ink/20 pt-14 md:pt-20">
            <SectionHead label={b.route.label} title={b.route.title} />
            <RouteBlock days={b.route.days} allDaysNote={b.route.allDaysNote} gpxFootnote={b.route.gpxFootnote} RouteMap={RouteMap} {...route} />
          </div>

          {b.routeLogic && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start mt-16 md:mt-24">
              <div>
                <SectionHead label={b.routeLogic.label} title={b.routeLogic.title} />
                <Paras paras={b.routeLogic.paras} />
              </div>
              {b.routeLogic.photo && <Photo {...b.routeLogic.photo} />}
            </div>
          )}
        </Container>
      </Band>

      {b.fuel && (
        <Band tone="paper" id="fuel" className="!pt-0 scroll-mt-32">
          <Container>
            <div className="border-t border-trax-ink/20 pt-14 md:pt-20 max-w-[62ch]">
              <SectionHead label={b.fuel.label} title={b.fuel.title} />
              <Paras paras={b.fuel.paras} />
            </div>
          </Container>
        </Band>
      )}

      {b.sleep && (
        <Band tone="paper" id="sleep" className="!pt-0 scroll-mt-32">
          <Container>
            <div className="border-t border-trax-ink/20 pt-14 md:pt-20">
              <SectionHead label={b.sleep.label} title={b.sleep.title} />
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {b.sleep.nights.map((n) => (
                  <li key={n.night} className="border-t-2 border-trax-ink pt-4">
                    <Label className="block">{n.night}</Label>
                    <p className="font-sans text-[22px] font-semibold leading-snug mt-2">{n.where}</p>
                    <p className="font-sans text-base font-semibold text-trax-stone mt-1">{n.type}</p>
                    <Body className="mt-3">{n.note}</Body>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
                <div>
                  <Paras paras={b.sleep.paras} />
                  {b.sleep.quote && <Body className="mt-6 border-l-4 border-trax-ink pl-5">{b.sleep.quote}</Body>}
                </div>
                {b.sleep.photo && <Photo {...b.sleep.photo} />}
              </div>
            </div>
          </Container>
        </Band>
      )}

      {b.bike && (
        <Band tone="bone" id="bike" className="scroll-mt-32">
          <Container>
            <SectionHead label={b.bike.label} title={b.bike.title} />
            <BulletList items={b.bike.items} />
            {b.bike.closing && <Body className="mt-8 font-semibold">{b.bike.closing}</Body>}
          </Container>
        </Band>
      )}

      {b.pack && (
        <Band tone="paper" id="pack" className="scroll-mt-32">
          <Container>
            <div className="max-w-[760px]">
              <SectionHead label={b.pack.label} title={b.pack.title} />
              <div className="mb-10"><Paras paras={b.pack.intro} /></div>
              <PackingChecklist groups={b.pack.groups} storageKey={b.pack.storageKey} doneLine={b.pack.doneLine} />
            </div>
          </Container>
        </Band>
      )}

      {b.rules && (
        <Band tone="ink" id="rules" className="scroll-mt-32">
          <Container>
            <SectionHead label={b.rules.label} title={b.rules.title} />
            <BulletList items={b.rules.items} />
            {b.rules.closing && <Body className="mt-8 font-semibold">{b.rules.closing}</Body>}
          </Container>
        </Band>
      )}

      {b.emergency && (
        <Band tone="bone" id="emergency" className="scroll-mt-32">
          <Container>
            <SectionHead label={b.emergency.label} title={b.emergency.title} />
            <Paras paras={b.emergency.paras} />
          </Container>
        </Band>
      )}

      <div className="py-10 text-center">
        <p className="font-sans text-[15px] text-trax-ash">{b.footer}</p>
      </div>
    </div>
  );
}
