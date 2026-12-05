import type { StudentContent } from './AdminContentSections'

type Props = { value: StudentContent; onChange: (next: StudentContent) => void }
type ProgramKey = 'top' | 'esel'

export function StudentCornerCompetitionEditor({ value, onChange }: Props) {
  const competition = value.competition
  function updateCompetition(patch: Partial<StudentContent['competition']>) { onChange({ ...value, competition: { ...competition, ...patch } }) }
  function updateProgram(key: ProgramKey, patch: Partial<StudentContent['competition'][ProgramKey]>) { updateCompetition({ [key]: { ...competition[key], ...patch } }) }
  return <>
    <div className="admin-panel"><h2>Knowledge Vault & Tax Luthor</h2>
      <label>Knowledge Vault quote<input value={value.quote} onChange={(e) => onChange({ ...value, quote: e.target.value })} /></label>
      <label>Quote author<input value={value.quoteAuthor} onChange={(e) => onChange({ ...value, quoteAuthor: e.target.value })} /></label>
      <label>YouTube preview video ID <small>Use the ID after ?v= in a YouTube URL</small><input value={value.youtubeVideoId} onChange={(e) => onChange({ ...value, youtubeVideoId: e.target.value })} /></label>
    </div>
    <div className="admin-panel"><h2>Competition Calendar</h2>
      <label>Introduction<input value={competition.calendar.intro} onChange={(e) => updateCompetition({ calendar: { ...competition.calendar, intro: e.target.value } })} /></label>
      <label>Recap URL<input value={competition.calendar.recapUrl} onChange={(e) => updateCompetition({ calendar: { ...competition.calendar, recapUrl: e.target.value } })} /></label>
      <label>Google Calendar URL<input value={competition.calendar.googleCalendarUrl} onChange={(e) => updateCompetition({ calendar: { ...competition.calendar, googleCalendarUrl: e.target.value } })} /></label>
    </div>
    <div className="admin-panel"><h2>Competition Funding</h2>
      <label>HnG introduction<textarea rows={5} value={competition.funding.hnGIntro} onChange={(e) => updateCompetition({ funding: { ...competition.funding, hnGIntro: e.target.value } })} /></label>
      <label>HnG logo path<input value={competition.funding.hnGLogo} onChange={(e) => updateCompetition({ funding: { ...competition.funding, hnGLogo: e.target.value } })} placeholder="/assets/student-corner/hng-logo.png" /></label>
      <label>HnG mechanism <small>One step per line</small><textarea rows={8} value={competition.funding.mechanism.join('\n')} onChange={(e) => updateCompetition({ funding: { ...competition.funding, mechanism: e.target.value.split('\n').filter(Boolean) } })} /></label>
      <label>Faculty funding steps <small>One step per line</small><textarea rows={5} value={competition.funding.facultySteps.join('\n')} onChange={(e) => updateCompetition({ funding: { ...competition.funding, facultySteps: e.target.value.split('\n').filter(Boolean) } })} /></label>
      {competition.funding.facultyLinks.map((link, index) => <div className="admin-resource-editor" key={index}><label>Link title<input value={link.title} onChange={(e) => updateCompetition({ funding: { ...competition.funding, facultyLinks: competition.funding.facultyLinks.map((item, i) => i === index ? { ...item, title: e.target.value } : item) } })} /></label><label>URL<input value={link.url} onChange={(e) => updateCompetition({ funding: { ...competition.funding, facultyLinks: competition.funding.facultyLinks.map((item, i) => i === index ? { ...item, url: e.target.value } : item) } })} /></label></div>)}
    </div>
    {(['top', 'esel'] as const).map((key) => {
      const program = competition[key]
      return <div className="admin-panel" key={key}><h2>{key === 'top' ? 'Tax Olympiad Preparation' : 'Essay Skill Enhancement Lab'}</h2>
        <label>Tagline<input value={program.tagline} onChange={(e) => updateProgram(key, { tagline: e.target.value })} /></label>
        <label>About<textarea rows={5} value={program.about} onChange={(e) => updateProgram(key, { about: e.target.value })} /></label>
        <div className="admin-mini-grid"><label>Benefits <small>One item per line</small><textarea rows={9} value={program.benefits.join('\n')} onChange={(e) => updateProgram(key, { benefits: e.target.value.split('\n').filter(Boolean) })} /></label><label>Who can join <small>One item per line</small><textarea rows={9} value={program.audience.join('\n')} onChange={(e) => updateProgram(key, { audience: e.target.value.split('\n').filter(Boolean) })} /></label></div>
        <label>Secret feature title<input value={program.secretTitle} onChange={(e) => updateProgram(key, { secretTitle: e.target.value })} /></label>
        <label>Secret popup message<textarea value={program.secretMessage} onChange={(e) => updateProgram(key, { secretMessage: e.target.value })} /></label>
        <label>Registration URL<input value={program.ctaUrl} onChange={(e) => updateProgram(key, { ctaUrl: e.target.value })} /></label>
        <h3>Frequently asked questions</h3>
        {program.faq.map((faq, index) => <div className="admin-resource-editor" key={index}><label>Question<input value={faq.q} onChange={(e) => updateProgram(key, { faq: program.faq.map((item, i) => i === index ? { ...item, q: e.target.value } : item) })} /></label><label>Answer<textarea rows={4} value={faq.a} onChange={(e) => updateProgram(key, { faq: program.faq.map((item, i) => i === index ? { ...item, a: e.target.value } : item) })} /></label></div>)}
        <label>Closing title<input value={program.closingTitle} onChange={(e) => updateProgram(key, { closingTitle: e.target.value })} /></label>
        <label>Closing text<textarea value={program.closingText} onChange={(e) => updateProgram(key, { closingText: e.target.value })} /></label>
        <div className="admin-mini-grid"><label>Closing quote<input value={program.quote} onChange={(e) => updateProgram(key, { quote: e.target.value })} /></label><label>Quote author<input value={program.quoteAuthor} onChange={(e) => updateProgram(key, { quoteAuthor: e.target.value })} /></label></div>
      </div>
    })}
  </>
}
