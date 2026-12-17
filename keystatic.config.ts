import { config, collection, singleton, fields } from '@keystatic/core'
import { block, wrapper } from '@keystatic/core/content-components'
import { CATEGORIES, CHECKS, PLACES, WORKERS, WORK_TYPES } from './lib/source/options'
import { EVENT_COSTS, EVENT_FORMATS, EVENT_TYPES } from './lib/events/rules'

const image = (label: string) =>
  fields.image({ label, directory: 'public/images/people', publicPath: '/images/people/' })

// The custom blocks articles can use (see components/mdx). The editor cannot
// open an article that contains a block it has not been told about.
const components = {
  Callout: wrapper({
    label: 'Callout box',
    schema: {
      type: fields.select({
        label: 'Type',
        options: [
          { label: 'Note', value: 'info' },
          { label: 'Important', value: 'warning' },
          { label: 'Tip', value: 'tip' },
        ],
        defaultValue: 'info',
      }),
    },
  }),
  ArticleImage: block({
    label: 'Image with caption',
    schema: {
      src: fields.text({ label: 'Image path (e.g. /images/articles/photo.jpg)' }),
      alt: fields.text({ label: 'Description for screen readers' }),
      caption: fields.text({ label: 'Caption (optional)' }),
    },
  }),
  YouTube: block({
    label: 'YouTube video',
    schema: {
      id: fields.text({ label: 'Video ID' }),
      title: fields.text({ label: 'Title' }),
    },
  }),
}

export default config({
  storage: (process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG)
    ? {
        kind: 'github',
        repo: { owner: 'HG-E', name: 'Healths.ng' },
      }
    : { kind: 'local' },

  ui: {
    brand: { name: 'Healths.ng CMS' },
  },

  collections: {
    articles: collection({
      label: 'Articles',
      slugField: 'title',
      path: 'content/articles/*/',
      entryLayout: 'content',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        excerpt: fields.text({ label: 'Excerpt', multiline: true }),
        // A plain path, not an upload field: the editor's upload field expects one
        // folder per article and deletes any other path when the article is saved.
        coverImage: fields.text({
          label: 'Cover image path',
          description: 'Put the file in public/images/articles, then enter /images/articles/file-name.webp',
        }),
        publishedAt: fields.date({
          label: 'Published Date',
          defaultValue: { kind: 'today' },
        }),
        author: fields.text({ label: 'Author Name' }),
        authorRole: fields.text({ label: 'Author Role (e.g. MBBS, FMCP, MPH)' }),
        authorBio: fields.text({ label: 'Author Bio', multiline: true }),
        authorAvatar: fields.image({
          label: 'Author Photo',
          directory: 'public/images/authors',
          publicPath: '/images/authors/',
        }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Health Tips', value: 'health-tips' },
            { label: 'Professional Growth', value: 'professional-growth' },
            { label: 'Digital Skills', value: 'digital-skills' },
            { label: 'Research', value: 'research' },
            { label: 'Community Health', value: 'community-health' },
          ],
          defaultValue: 'health-tips',
        }),
        featured: fields.checkbox({ label: 'Feature on Homepage' }),
        seoTitle: fields.text({ label: 'SEO Title (leave blank to use article title)' }),
        seoDescription: fields.text({ label: 'SEO Description (leave blank to use excerpt)' }),
        tags: fields.array(
          fields.text({ label: 'Tag' }),
          { label: 'Tags', itemLabel: (props) => props.value ?? 'Tag' }
        ),
        // Review and article extras. Each block shows only when filled.
        reviewer: fields.relationship({
          label: 'Reviewer (only once they have actually reviewed this article)',
          collection: 'reviewers',
        }),
        reviewedAt: fields.date({ label: 'Review date' }),
        nextReviewAt: fields.date({ label: 'Next review due' }),
        keyTakeaways: fields.array(fields.text({ label: 'Takeaway' }), {
          label: 'Key takeaways',
          itemLabel: (props) => props.value || 'Takeaway',
        }),
        warningSigns: fields.text({ label: 'When to see a professional', multiline: true }),
        sources: fields.array(fields.text({ label: 'Reference, publisher, year' }), {
          label: 'Sources',
          itemLabel: (props) => props.value || 'Source',
        }),
        content: fields.mdx({ label: 'Content', components }),
      },
    }),
    reviewers: collection({
      label: 'Reviewers',
      slugField: 'name',
      path: 'content/reviewers/*',
      format: { data: 'yaml' },
      schema: {
        name: fields.slug({ name: { label: 'Full name' } }),
        credential: fields.text({ label: 'Credential or title (e.g. Chief Nurse)' }),
        details: fields.text({ label: 'Specialty, employer or practice' }),
        registration: fields.text({ label: 'Registration body and number (only if checked)' }),
        photo: image('Photo'),
      },
    }),
    spotlights: collection({
      label: 'Spotlights',
      slugField: 'name',
      path: 'content/spotlights/*/',
      entryLayout: 'content',
      format: { contentField: 'content' },
      schema: {
        name: fields.slug({ name: { label: 'Professional name' } }),
        specialty: fields.text({ label: 'Specialty' }),
        city: fields.text({ label: 'City' }),
        portrait: image('Portrait'),
        quote: fields.text({ label: 'Quote from the interview', multiline: true }),
        oneLine: fields.text({ label: 'One-line story (about 140 characters)' }),
        summary: fields.text({ label: 'Three-sentence story', multiline: true }),
        registrationVerified: fields.checkbox({ label: 'We have checked this registration' }),
        registration: fields.text({ label: 'Registration body and number checked' }),
        sponsored: fields.checkbox({ label: 'Paid feature (labelled Sponsored)' }),
        publishedAt: fields.date({ label: 'Published date', defaultValue: { kind: 'today' } }),
        content: fields.mdx({ label: 'Full story', components }),
      },
    }),
    suppliers: collection({
      label: 'Source: suppliers',
      slugField: 'name',
      path: 'content/suppliers/*',
      format: { data: 'yaml' },
      schema: {
        name: fields.slug({ name: { label: 'Business name' } }),
        published: fields.checkbox({ label: 'Show on the website (supplier has approved the listing)' }),
        summary: fields.text({ label: 'What they offer', multiline: true }),
        categories: fields.multiselect({ label: 'Categories', options: CATEGORIES, defaultValue: [] }),
        places: fields.multiselect({ label: 'States served', options: PLACES.map((p) => ({ label: p, value: p })), defaultValue: [] }),
        website: fields.text({ label: 'Website (starting https://)' }),
        checks: fields.array(
          fields.object({
            what: fields.select({ label: 'What was checked', options: CHECKS, defaultValue: 'registration' }),
            how: fields.text({ label: 'How (e.g. searched the CAC register, visited)' }),
            date: fields.date({ label: 'Date checked (a check without a date is not shown)' }),
          }),
          { label: 'Checks actually done', itemLabel: (p) => p.fields.what.value }
        ),
        founding: fields.checkbox({ label: 'Founding supplier' }),
        sponsored: fields.checkbox({ label: 'Paying for promotion (labelled Sponsored)' }),
      },
    }),
    // Approved job listings only. Never save the sender's own contact details here:
    // this repository is public. A listing shows only while "Show" is ticked and
    // its closing date has not passed.
    jobs: collection({
      label: 'Jobs (approved listings)',
      slugField: 'title',
      path: 'content/jobs/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Job title' } }),
        published: fields.checkbox({ label: 'Show on the website (employer and job checked and approved)' }),
        employer: fields.text({ label: 'Employer' }),
        worker: fields.select({ label: 'Kind of worker', options: WORKERS.map((w) => ({ label: w, value: w })), defaultValue: 'Something else' }),
        workType: fields.select({ label: 'Type of work', options: WORK_TYPES.map((w) => ({ label: w, value: w })), defaultValue: 'Permanent' }),
        place: fields.select({ label: 'State', options: PLACES.map((p) => ({ label: p, value: p })), defaultValue: 'Lagos' }),
        details: fields.text({ label: 'About the job', multiline: true }),
        howToApply: fields.text({ label: 'How to apply (email, phone or https:// address; shown publicly)' }),
        postedAt: fields.date({ label: 'Date listed', defaultValue: { kind: 'today' } }),
        closes: fields.date({ label: 'Applications close (it disappears after this day)' }),
      },
    }),
    // Approved events. Anything waiting for approval is NOT kept here, because
    // this repository is public. An event shows only while "Show" is ticked and
    // its date has not passed.
    events: collection({
      label: 'Events (approved listings)',
      slugField: 'title',
      path: 'content/events/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Event name' } }),
        published: fields.checkbox({ label: 'Show on the website (organiser and event checked and approved)' }),
        organiser: fields.text({ label: 'Organiser' }),
        type: fields.select({ label: 'Kind of event', options: EVENT_TYPES.map((t) => ({ label: t, value: t })), defaultValue: 'Something else' }),
        format: fields.select({ label: 'Where does it happen?', options: EVENT_FORMATS.map((t) => ({ label: t, value: t })), defaultValue: 'In person' }),
        place: fields.text({ label: 'State (exactly as in the form; leave empty if online)' }),
        venue: fields.text({ label: 'Venue (leave empty if online)' }),
        date: fields.date({ label: 'Date (it disappears after this day)' }),
        time: fields.text({ label: 'Time' }),
        details: fields.text({ label: 'About the event', multiline: true }),
        cost: fields.select({ label: 'Cost', options: EVENT_COSTS.map((t) => ({ label: t, value: t })), defaultValue: 'Free' }),
        link: fields.text({ label: 'How to join (email, phone or https:// address; shown publicly)' }),
        postedAt: fields.date({ label: 'Date listed', defaultValue: { kind: 'today' } }),
      },
    }),
    sourceReviews: collection({
      label: 'Source: buyer reviews',
      slugField: 'title',
      path: 'content/source-reviews/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Request reference' } }),
        supplier: fields.relationship({ label: 'Supplier', collection: 'suppliers' }),
        rating: fields.select({ label: 'Rating', options: ['1', '2', '3', '4', '5'].map((n) => ({ label: n, value: n })), defaultValue: '3' }),
        onTime: fields.checkbox({ label: 'On time' }),
        asDescribed: fields.checkbox({ label: 'As described' }),
        comment: fields.text({ label: 'Comment', multiline: true }),
        reviewer: fields.text({ label: 'Shown as' }),
        date: fields.date({ label: 'Date' }),
        published: fields.checkbox({ label: 'Show on the website (checked against the request)' }),
      },
    }),
  },

  singletons: {
    site: singleton({
      label: 'Site content (blocks stay hidden until filled)',
      path: 'content/site/settings',
      format: { data: 'yaml' },
      schema: {
        founderNote: fields.text({ label: 'Home: note from the founder', multiline: true }),
        founderPhoto: image('Founder photo (home and about)'),
        ourStory: fields.text({ label: 'About: our story', multiline: true }),
        team: fields.array(
          fields.object({
            name: fields.text({ label: 'Name' }),
            role: fields.text({ label: 'Role' }),
            bio: fields.text({ label: 'Two lines about them', multiline: true }),
            photo: image('Photo'),
          }),
          { label: 'About: team members besides the founder', itemLabel: (p) => p.fields.name.value || 'Person' }
        ),
        editorialSources: fields.text({ label: 'Editorial policy: sources', multiline: true }),
        editorialCorrections: fields.text({ label: 'Editorial policy: updates and corrections', multiline: true }),
        editorialIndependence: fields.text({ label: 'Editorial policy: independence', multiline: true }),
        spotlightPolicy: fields.text({ label: 'Spotlights: free, editorial or paid?', multiline: true }),
        reviewPreparer: fields.text({ label: 'Free review page: who prepares the review (full sentence)', multiline: true }),
        facilitatorPhoto: image('Training: facilitator photo'),
        cohortLinkedIn: fields.text({ label: 'Training: LinkedIn cohort length, date, format' }),
        cohortResearch: fields.text({ label: 'Training: research cohort length, date, format' }),
        cohortLiteracy: fields.text({ label: 'Training: digital literacy cohort length, date, format' }),
        cohortMarketing: fields.text({ label: 'Training: marketing cohort length, date, format' }),
        asmScreenshot: image('Our work: ASM website screenshot (needs permission)'),
        asmResult: fields.text({ label: 'Our work: ASM result (only figures you can show)', multiline: true }),
        asmQuote: fields.text({ label: 'Our work: quote from the organiser', multiline: true }),
        asmQuoteBy: fields.text({ label: 'Our work: quote attribution (name, role)' }),
      },
    }),
  },
})
