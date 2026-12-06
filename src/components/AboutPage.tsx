import React from 'react';
import {
  Award,
  ShieldCheck,
  Users,
  User,
  CheckCircle2,
  Activity,
  ClipboardList,
  Plus,
  Trash2,
  ImagePlus,
} from 'lucide-react';
import { EditableImage, EditableText } from './cms/Editable';
import { useSiteContent } from '../context/SiteContentContext';

interface MemberDefaults {
  initials: string;
  name: string;
  role: string;
  bio: string;
}

const DEFAULT_BOARD_IDS = ['0', '1', '2'];
const DEFAULT_BOARD_MEMBERS: Record<string, MemberDefaults> = {
  '0': {
    initials: 'M.R',
    name: 'Michael Rodriguez',
    role: 'Board Chairman / Treasurer',
    bio: 'Brings over 12 years of executive operations experience to oversee compliance, fiduciary structure, grant distributions, and strategic corporate alliances.',
  },
  '1': {
    initials: 'S.J',
    name: 'Sarah Jenkins, LCSW',
    role: 'Board Trustee / Clinical Liaison',
    bio: 'Licensed Clinical Social Worker overseeing youth developmental safety, trauma-informed coaching alignments, and mental health gatekeeper standards compliance.',
  },
  '2': {
    initials: 'M.T',
    name: 'Marcus Thompson',
    role: 'Board Secretary & Schools Liaison',
    bio: 'Coordinates academic pathways, local school board alignments, and CMO casework intake operations across Bergen and Hudson counties.',
  },
};

const DEFAULT_STAFF_IDS = ['0', '1'];
const DEFAULT_STAFF_MEMBERS: Record<string, MemberDefaults> = {
  '0': {
    initials: 'D.V',
    name: 'Coach Derrick Vance',
    role: 'Head Boxing Trainer & Safety Coach',
    bio: 'USA Boxing certified trainer guiding youth through intense cardio drills, focus pads, and technique courses while tracking mental stamina and discipline.',
  },
  '1': {
    initials: 'A.L',
    name: 'Coach Alex Logan',
    role: 'Youth Outreach Specialist & Behavior Coach',
    bio: 'Leads student mentor group huddles. Alex focuses on daily calendar routines, behavioral journals, and school-to-home consistency coordinates.',
  },
};

function parseMemberIds(raw: string, fallback: string[]): string[] {
  const trimmed = raw.trim();
  if (trimmed === '__none__') return [];
  if (!trimmed) return fallback;
  return trimmed
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && s !== '__none__');
}

export default function AboutPage() {
  const {
    getText,
    setText,
    activeSettings,
    isConsoleMode,
    consoleEditMode,
    setActiveImageEdit,
  } = useSiteContent();
  const canEdit = isConsoleMode && consoleEditMode;

  const boardIds = parseMemberIds(
    getText('about.board.ids', DEFAULT_BOARD_IDS.join(',')),
    DEFAULT_BOARD_IDS
  );
  const staffIds = parseMemberIds(
    getText('about.staff.ids', DEFAULT_STAFF_IDS.join(',')),
    DEFAULT_STAFF_IDS
  );

  const handleAddBoardMember = () => {
    const newId = `b${Date.now().toString(36)}`;
    const nextIds = [...boardIds, newId];
    setText('about.board.ids', nextIds.join(','));
    setText(`about.board.${newId}.initials`, 'N.M');
    setText(`about.board.${newId}.name`, 'New Board Member');
    setText(`about.board.${newId}.role`, 'Board Member / Advisor');
    setText(
      `about.board.${newId}.bio`,
      'Click to edit this board member bio, credentials, and community role.'
    );
  };

  const handleRemoveBoardMember = (idToRemove: string) => {
    const nextIds = boardIds.filter((id) => id !== idToRemove);
    setText('about.board.ids', nextIds.length > 0 ? nextIds.join(',') : '__none__');
  };

  const handleAddStaffMember = () => {
    const newId = `s${Date.now().toString(36)}`;
    const nextIds = [...staffIds, newId];
    setText('about.staff.ids', nextIds.join(','));
    setText(`about.staff.${newId}.initials`, 'N.S');
    setText(`about.staff.${newId}.name`, 'New Coach / Staff');
    setText(`about.staff.${newId}.role`, 'Youth Mentor & Coach');
    setText(
      `about.staff.${newId}.bio`,
      'Click to edit this staff member profile, certifications, and program responsibilities.'
    );
  };

  const handleRemoveStaffMember = (idToRemove: string) => {
    const nextIds = staffIds.filter((id) => id !== idToRemove);
    setText('about.staff.ids', nextIds.length > 0 ? nextIds.join(',') : '__none__');
  };

  const founderPhoto = activeSettings.imageOverrides['about.founder.photo'];
  const storyPoints = [
    {
      title: "It Started With One Parent",
      content: "Project 201 started with a simple request. A parent reached out and asked, 'Can you mentor my son?' There was no program. No funding. No organization. Just one young person who needed guidance—and a decision to show up."
    },
    {
      title: "From One to Many",
      content: "That one relationship turned into another. Then another. Families began reaching out. Kids needed structure, discipline, and someone who believed in them. What started with one child quickly became something bigger."
    },
    {
      title: "Real Impact",
      content: "We've worked with youth who successfully came off probation, improved behavior at home and school, and built confidence, discipline, and direction. This is real impact happening in our communities."
    }
  ];

  const certifications = [
    {
      title: "USA Boxing Certified",
      desc: "Registered national boxing coach authority guiding youth through structured boxing drills for focus, discipline, and physical endurance."
    },
    {
      title: "Rutgers Youth Sports Safety Certified",
      desc: "Certified athletic instructor specializing in general physical safety protocols and physical development guidelines."
    },
    {
      title: "Mental Health First Aid",
      desc: "Completed national designations to verify behavioral concerns, identify immediate issues, and resolve stress safely."
    },
    {
      title: "QPR Suicide Prevention Instructor",
      desc: "Licensed Gatekeeper Instructor (New Jersey) ensuring youth leaders are equipped with clinical crisis identification plans."
    },
    {
      title: "Certified Personal Trainer",
      desc: "Professional sports training authority focused on strength, speed, muscle conditioning, and proper form."
    },
    {
      title: "CPR & First Aid Certified",
      desc: "Certified in Cardiopulmonary Resuscitation (CPR), Automated External Defibrillator (AED) usage, and advanced basic first aid for emergency scenarios."
    }
  ];

  const credentialsList = [
    "Behavioral Assistant (CMO / PerformCare)",
    "Certified Personal Trainer (CPT)",
    "Strength & Conditioning Specialist Certified",
    "Certified Youth Nutritionist",
    "Rutgers Youth Sports Safety Certified Instructor",
    "QPR Suicide Prevention Gatekeeper Instructor (NJ)"
  ];

  return (
    <div className="pt-24 min-h-screen bg-slate-50/25">
      {/* About Hero Header */}
      <section className="bg-brand-blue text-white py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-15">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,white,transparent)]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 max-w-6xl text-center">
          <EditableText
            id="about.hero.eyebrow"
            as="span"
            label="About Hero Eyebrow"
            defaultText="A statewide youth umbrella organization"
            className="text-brand-light-blue font-bold uppercase tracking-[0.25em] text-[10px] block mb-3 font-display"
          />
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white uppercase mb-6 leading-tight">
            <EditableText
              id="about.hero.title1"
              label="About Hero Title Line 1"
              defaultText="WHO WE ARE &"
            />{' '}
            <br />
            <EditableText
              id="about.hero.title2"
              label="About Hero Title Line 2"
              defaultText="OUR MOVEMENT"
              className="font-bold text-brand-light-blue"
            />
          </h1>
          <EditableText
            id="about.hero.subtitle"
            as="p"
            multiline
            label="About Hero Subtitle"
            defaultText="Project 201 is a professional statewide youth organization, working tirelessly across New Jersey to combine elite athletic conditioning with persistent character and behavior development."
            className="max-w-2xl mx-auto text-slate-300 font-light text-sm md:text-base leading-relaxed"
          />
        </div>
      </section>

      {/* Narrative & Quote */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Visual Panel */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-2xl relative z-10 border-4 border-white">
                <EditableImage
                  id="about.portrait"
                  defaultSrc="https://lh3.googleusercontent.com/d/10NdIV7FeIt5tIMhFOWKsiMuM-uyhI_Db"
                  alt="Authentic training environment portrait"
                  label="About Page Feature Portrait"
                  className="w-full h-full object-cover select-none"
                />
              </div>
              <div className="absolute -top-6 -left-6 w-full h-full border-4 border-brand-light-blue/20 rounded-[3.5rem] -z-10" />
              
              <div className="absolute -bottom-6 -right-6 p-8 bg-brand-blue text-white rounded-3xl z-20 shadow-2xl max-w-xs hidden md:block">
                <EditableText
                  id="about.quote.text"
                  as="p"
                  multiline
                  label="About Quote"
                  defaultText='"Stay away from those people who try to disparage your ambitions. Great minds will give you a feeling that you can become great too."'
                  className="text-sm font-light italic leading-relaxed text-slate-100"
                />
                <footer className="mt-4 font-bold text-[10px] uppercase tracking-widest text-brand-light-blue font-display">
                  <EditableText
                    id="about.quote.author"
                    label="About Quote Attribution"
                    defaultText="— Mark Twain"
                  />
                </footer>
              </div>
            </div>

            {/* Narrative Stories Column */}
            <div>
              <EditableText
                id="about.genesis.badge"
                as="span"
                label="About Genesis Badge"
                defaultText="Our Genesis"
                className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.25em] text-brand-blue uppercase bg-brand-blue/5 rounded-full font-display"
              />
              <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-8 uppercase leading-tight">
                <EditableText
                  id="about.genesis.title1"
                  label="About Genesis Heading 1"
                  defaultText="Why We Do"
                />{' '}
                <br />
                <EditableText
                  id="about.genesis.title2"
                  label="About Genesis Heading 2"
                  defaultText="What We Do"
                  className="text-brand-light-blue font-light"
                />
              </h2>

              <div className="space-y-10">
                {storyPoints.map((point, idx) => (
                  <div key={idx} className="relative pl-8 border-l border-slate-200 hover:border-brand-light-blue transition-all duration-300">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 bg-brand-light-blue rounded-full" />
                    <EditableText
                      id={`about.story.${idx}.title`}
                      as="h3"
                      label={`Story Point ${idx + 1} Title`}
                      defaultText={point.title}
                      className="text-lg font-bold text-slate-800 mb-1.5 uppercase font-display select-none tracking-tight"
                    />
                    <EditableText
                      id={`about.story.${idx}.content`}
                      as="p"
                      multiline
                      label={`Story Point ${idx + 1} Body`}
                      defaultText={point.content}
                      className="text-slate-600 font-light text-sm leading-relaxed"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-slate-950 rounded-[2.5rem] text-white relative overflow-hidden shadow-lg border border-white/5">
                <EditableText
                  id="about.vision.title"
                  as="h4"
                  label="Core Vision Title"
                  defaultText="Our Core Vision"
                  className="text-lg font-bold font-display uppercase text-brand-light-blue mb-3"
                />
                <EditableText
                  id="about.vision.desc"
                  as="p"
                  multiline
                  label="Core Vision Description"
                  defaultText="If one mentor can alter the destination of a single life, imagine what a unified state-registered community organization can achieve. We are creating reliable safety lines using movement, athletics, and mutual accountability."
                  className="text-slate-400 font-light text-xs md:text-sm leading-relaxed"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Dynamic Certifications Grid */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative ambient background lights */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-light-blue/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <EditableText
              id="about.certs.eyebrow"
              as="span"
              label="About Certifications Eyebrow"
              defaultText="Credibility & Compliance Standards"
              className="text-brand-light-blue font-bold uppercase tracking-[0.25em] text-[10px] block font-display"
            />
            <EditableText
              id="about.certs.title"
              as="h2"
              label="About Certifications Heading"
              defaultText="STATEWIDE PROFESSIONAL CERTIFICATIONS"
              className="font-display text-3xl md:text-4xl font-bold uppercase text-white leading-tight"
            />
            <EditableText
              id="about.certs.subtitle"
              as="p"
              multiline
              label="About Certifications Subtitle"
              defaultText="Every trainer, counselor, and leader within Project 201 is fully vetted, licensed, and checked. We maintain active compliance with national athletic circles and state youth safety councils."
              className="text-slate-400 font-light text-xs md:text-sm leading-relaxed"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <div 
                key={idx} 
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-brand-light-blue hover:bg-white/[0.07] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand-light-blue/10 flex items-center justify-center text-brand-light-blue mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <EditableText
                    id={`about.cert.${idx}.title`}
                    as="h3"
                    label={`Certification ${idx + 1} Title`}
                    defaultText={cert.title}
                    className="font-display font-bold text-sm tracking-wide uppercase text-white mb-2"
                  />
                  <EditableText
                    id={`about.cert.${idx}.desc`}
                    as="p"
                    multiline
                    label={`Certification ${idx + 1} Description`}
                    defaultText={cert.desc}
                    className="text-slate-400 font-light text-[11px] leading-relaxed"
                  />
                </div>
                
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-brand-light-blue text-[9px] font-bold uppercase tracking-widest">
                  <span>VETTED STATUS</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Board Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <EditableText
              id="about.leadership.eyebrow"
              as="span"
              label="Leadership Eyebrow"
              defaultText="Legitimacy, Compliance & Guidance"
              className="text-brand-light-blue font-bold uppercase tracking-[0.2em] text-[9px] block font-display"
            />
            <EditableText
              id="about.leadership.title"
              as="h2"
              label="Leadership Heading"
              defaultText="LEADERSHIP & BOARD OF DIRECTORS"
              className="font-display text-3xl font-bold text-slate-900 uppercase"
            />
            <EditableText
              id="about.leadership.subtitle"
              as="p"
              multiline
              label="Leadership Subtitle"
              defaultText="Our leadership, trustees, and advisors coordinate closely with New Jersey schools, CMO coordinators, and safety commissions."
              className="text-slate-500 font-light text-xs mt-2"
            />
          </div>

          {/* Founder Feature Segment */}
          <div className="bg-white rounded-[3rem] p-8 md:p-14 border border-slate-100 shadow-xl relative overflow-hidden mb-12">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-light-blue/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex flex-col md:flex-row gap-12 items-center">
              {/* Leader Avatar / Editable Portrait */}
              <div className="w-48 h-48 md:w-56 md:h-56 shrink-0 relative">
                <div className="w-full h-full rounded-[2.5rem] overflow-hidden border-8 border-slate-50 shadow-md bg-slate-100 flex items-center justify-center relative">
                  {founderPhoto ? (
                    <EditableImage
                      id="about.founder.photo"
                      defaultSrc={founderPhoto}
                      alt="Founder Portrait"
                      label="Founder Portrait"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <User className="absolute w-20 h-20 text-slate-350" strokeWidth={1} />
                      <div className="absolute inset-0 bg-brand-blue/5 flex items-center justify-center">
                        <EditableText
                          id="about.founder.initials"
                          label="Founder Initials"
                          defaultText="S.K"
                          className="font-display font-bold text-3xl text-brand-blue"
                        />
                      </div>
                      {canEdit && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveImageEdit({
                              id: 'about.founder.photo',
                              label: 'Founder Portrait Photo',
                              defaultSrc: 'https://lh3.googleusercontent.com/d/10NdIV7FeIt5tIMhFOWKsiMuM-uyhI_Db',
                            })
                          }
                          className="absolute bottom-3 left-3 z-30 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-950/90 hover:bg-slate-900 text-white border border-sky-400/60 text-[11px] font-semibold shadow-lg cursor-pointer"
                        >
                          <ImagePlus className="w-3.5 h-3.5 text-sky-400" />
                          <span>Upload Photo</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
                {/* Badge Overlay */}
                <div className="pointer-events-none absolute -bottom-4 -right-4 bg-brand-blue text-white w-20 h-20 rounded-full flex flex-col items-center justify-center border-4 border-white shadow-lg text-center p-2">
                  <Award className="w-5 h-5 text-brand-light-blue" />
                  <span className="text-[7px] font-bold uppercase tracking-widest block mt-0.5">FOUNDER</span>
                </div>
              </div>

              {/* Leader Bio Detail Info */}
              <div className="space-y-6 flex-1 text-center md:text-left">
                <div>
                  <EditableText
                    id="about.founder.badge"
                    as="span"
                    label="Founder Role Badge"
                    defaultText="Youth Dev Specialist"
                    className="px-3 py-1 bg-brand-blue/5 text-brand-blue text-[9px] font-bold tracking-widest uppercase rounded-full inline-block mb-3 font-display"
                  />
                  <EditableText
                    id="about.founder.name"
                    as="h3"
                    label="Founder Name"
                    defaultText="SHAWN KELLY"
                    className="font-display text-3xl font-bold text-slate-900 mb-1"
                  />
                  <EditableText
                    id="about.founder.title"
                    as="p"
                    label="Founder Title"
                    defaultText="Founder & Executive Director"
                    className="text-brand-light-blue font-bold text-xs uppercase tracking-[0.15em] font-display"
                  />
                </div>

                <div className="space-y-4 text-slate-600 font-light text-sm leading-relaxed text-left">
                  <EditableText
                    id="about.founder.bio1"
                    as="p"
                    multiline
                    label="Founder Bio Paragraph 1"
                    defaultText="Shawn's lifelong relationship with sports and performance athletics includes competing in high-profile NFL-caliber combines, playing professional rugby, and logging years of elite athletic training design. But his fundamental shift in purpose emerged during his career as a state correctional officer. Working on the frontlines, he saw firsthand how a lack of structure, support systems, and proactive mentorship early in life too often funneled promising young people into the justice system."
                  />
                  <EditableText
                    id="about.founder.bio2"
                    as="p"
                    multiline
                    label="Founder Bio Paragraph 2"
                    defaultText="Project 201 was founded directly as an antidote to that cycle. Combining his coaching pedigree with a realistic, high-accountability philosophy, Shawn designed a youth development system where athletic discipline serves as the ultimate gateway. Through sports conditioning and boxing mentorship, youth build the structure, emotional resilience, and communication skills necessary to succeed as leaders in their own communities."
                  />
                </div>

                <div>
                  <h4 className="font-display text-[10px] font-bold text-slate-850 uppercase tracking-widest mb-4 flex items-center gap-2 justify-center md:justify-start">
                    <ClipboardList className="w-4 h-4 text-brand-blue" />
                    <EditableText
                      id="about.founder.credentialsTitle"
                      label="Founder Credentials Heading"
                      defaultText="Verified Credentials"
                    />
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2 text-left">
                    {credentialsList.map((cred, idx) => (
                      <div key={idx} className="flex gap-2 items-center text-xs text-slate-600 font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-light-blue shrink-0" />
                        <EditableText
                          id={`about.founder.cred.${idx}`}
                          label={`Founder Credential ${idx + 1}`}
                          defaultText={cred}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Board Of Trustees & Key Advisors Grid */}
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 border-slate-100">
              <h3 className="font-display font-bold text-slate-850 text-sm tracking-widest uppercase text-left flex items-center gap-2">
                <Users className="w-4 h-4 text-brand-light-blue" />
                <EditableText
                  id="about.board.sectionTitle"
                  label="Board Section Title"
                  defaultText="Board Trustees & Key Officers"
                />
              </h3>
              {canEdit && (
                <button
                  type="button"
                  onClick={handleAddBoardMember}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-blue hover:bg-blue-900 text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Board Member</span>
                </button>
              )}
            </div>
            
            {boardIds.length === 0 ? (
              <div className="p-8 rounded-3xl border border-dashed border-slate-200 bg-white text-center text-xs text-slate-500">
                No board members listed. {canEdit ? 'Click "Add Board Member" above to add one.' : ''}
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                {boardIds.map((memberId, idx) => {
                  const defaults = DEFAULT_BOARD_MEMBERS[memberId] || {
                    initials: 'B.M',
                    name: 'Board Member',
                    role: 'Board Trustee',
                    bio: 'Click to edit board member bio and role.',
                  };
                  const photoOverride = activeSettings.imageOverrides[`about.board.${memberId}.photo`];

                  return (
                    <div
                      key={memberId}
                      className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between relative group"
                    >
                      {canEdit && (
                        <button
                          type="button"
                          onClick={() => handleRemoveBoardMember(memberId)}
                          title="Remove board member"
                          className="absolute top-4 right-4 p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer z-20"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-14 h-14 rounded-2xl bg-brand-blue/5 flex items-center justify-center font-display font-bold text-brand-blue overflow-hidden relative shrink-0 border border-slate-100">
                            {photoOverride ? (
                              <EditableImage
                                id={`about.board.${memberId}.photo`}
                                defaultSrc={photoOverride}
                                alt={`Board member ${idx + 1} photo`}
                                label={`Board Member ${idx + 1} Photo`}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <EditableText
                                id={`about.board.${memberId}.initials`}
                                label={`Board Member ${idx + 1} Initials`}
                                defaultText={defaults.initials}
                                className="font-display font-bold text-brand-blue"
                              />
                            )}
                          </div>
                          {canEdit && !photoOverride && (
                            <button
                              type="button"
                              onClick={() =>
                                setActiveImageEdit({
                                  id: `about.board.${memberId}.photo`,
                                  label: `Board Member ${idx + 1} Photo`,
                                  defaultSrc: 'https://lh3.googleusercontent.com/d/10NdIV7FeIt5tIMhFOWKsiMuM-uyhI_Db',
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-700 cursor-pointer"
                            >
                              <ImagePlus className="w-3 h-3 text-brand-blue" />
                              <span>Photo</span>
                            </button>
                          )}
                        </div>
                        <EditableText
                          id={`about.board.${memberId}.name`}
                          as="h4"
                          label={`Board Member ${idx + 1} Name`}
                          defaultText={defaults.name}
                          className="font-display font-bold text-slate-900 text-sm tracking-wide uppercase block"
                        />
                        <EditableText
                          id={`about.board.${memberId}.role`}
                          as="span"
                          label={`Board Member ${idx + 1} Role`}
                          defaultText={defaults.role}
                          className="text-[10px] text-brand-light-blue font-bold uppercase tracking-wider block mt-0.5"
                        />
                        <EditableText
                          id={`about.board.${memberId}.bio`}
                          as="p"
                          multiline
                          label={`Board Member ${idx + 1} Bio`}
                          defaultText={defaults.bio}
                          className="text-slate-500 font-light text-xs leading-relaxed mt-3"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Our Coaches & Frontline Staff */}
          <div className="space-y-8 mt-16">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 border-slate-100">
              <h3 className="font-display font-bold text-slate-850 text-sm tracking-widest uppercase text-left flex items-center gap-2">
                <Activity className="w-4 h-4 text-brand-light-blue" />
                <EditableText
                  id="about.staff.sectionTitle"
                  label="Staff Section Title"
                  defaultText="Frontline Coaches & Staff"
                />
              </h3>
              {canEdit && (
                <button
                  type="button"
                  onClick={handleAddStaffMember}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-blue hover:bg-blue-900 text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Staff Member</span>
                </button>
              )}
            </div>
            
            {staffIds.length === 0 ? (
              <div className="p-8 rounded-3xl border border-dashed border-slate-200 bg-white text-center text-xs text-slate-500">
                No staff members listed. {canEdit ? 'Click "Add Staff Member" above to add one.' : ''}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {staffIds.map((staffId, idx) => {
                  const defaults = DEFAULT_STAFF_MEMBERS[staffId] || {
                    initials: 'S.M',
                    name: 'Coach / Staff Member',
                    role: 'Youth Mentor & Coach',
                    bio: 'Click to edit staff member bio and certifications.',
                  };
                  const photoOverride = activeSettings.imageOverrides[`about.staff.${staffId}.photo`];

                  return (
                    <div
                      key={staffId}
                      className="bg-slate-50/70 p-6 rounded-3xl border border-slate-100 shadow-sm flex gap-4 items-start relative"
                    >
                      {canEdit && (
                        <button
                          type="button"
                          onClick={() => handleRemoveStaffMember(staffId)}
                          title="Remove staff member"
                          className="absolute top-4 right-4 p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer z-20"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <div className="flex flex-col items-center gap-1.5 shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-brand-blue text-white flex items-center justify-center font-display font-bold overflow-hidden relative">
                          {photoOverride ? (
                            <EditableImage
                              id={`about.staff.${staffId}.photo`}
                              defaultSrc={photoOverride}
                              alt={`Staff member ${idx + 1} photo`}
                              label={`Staff Member ${idx + 1} Photo`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <EditableText
                              id={`about.staff.${staffId}.initials`}
                              label={`Staff Member ${idx + 1} Initials`}
                              defaultText={defaults.initials}
                              className="font-display font-bold text-white"
                            />
                          )}
                        </div>
                        {canEdit && !photoOverride && (
                          <button
                            type="button"
                            onClick={() =>
                              setActiveImageEdit({
                                id: `about.staff.${staffId}.photo`,
                                label: `Staff Member ${idx + 1} Photo`,
                                defaultSrc: 'https://lh3.googleusercontent.com/d/10NdIV7FeIt5tIMhFOWKsiMuM-uyhI_Db',
                              })
                            }
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            <ImagePlus className="w-3 h-3 text-brand-blue" />
                            <span>Photo</span>
                          </button>
                        )}
                      </div>
                      <div className="flex-1 min-w-0 pr-6">
                        <EditableText
                          id={`about.staff.${staffId}.name`}
                          as="h4"
                          label={`Staff Member ${idx + 1} Name`}
                          defaultText={defaults.name}
                          className="font-display font-bold text-slate-900 text-sm tracking-wide uppercase block"
                        />
                        <EditableText
                          id={`about.staff.${staffId}.role`}
                          as="span"
                          label={`Staff Member ${idx + 1} Role`}
                          defaultText={defaults.role}
                          className="text-[10px] text-brand-light-blue font-bold uppercase tracking-wider block mt-0.5"
                        />
                        <EditableText
                          id={`about.staff.${staffId}.bio`}
                          as="p"
                          multiline
                          label={`Staff Member ${idx + 1} Bio`}
                          defaultText={defaults.bio}
                          className="text-slate-500 font-light text-xs leading-relaxed mt-2"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
