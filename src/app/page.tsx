import Page from '@/components/Page';
import CustomCursor from '@/components/custom-crusor/Cursor';
import RecentWork from '@/components/Recent-Work';
import Hero2 from '@/components/Layout/Hero2';
import AboutMe from '@/components/About-me';
import Testimonials from '@/components/Testimonials';
import Wrapper from '@/components/Wrapper';
import AppContext from '@/context/globalContext';
import JsonLd from '@/components/JsonLd';
import { getCaseStudies, getWorkCards } from '@/lib/content';
import { getTestimonials, REVIEW_FORM_URL } from '@/lib/testimonials';
import { SITE, pageMetadata, profilePageJsonLd } from '@/lib/site';

export const metadata = pageMetadata({ title: SITE.title, path: '/', absoluteTitle: true });

// Approved reviews are read from the form's sheet; check for new ones hourly.
export const revalidate = 3600;

export default async function Home() {
  const [cards, caseStudies, testimonials] = await Promise.all([getWorkCards(), getCaseStudies(), getTestimonials()]);
  return (
    <AppContext>
      <JsonLd data={profilePageJsonLd(caseStudies)} />
      <div className="flex min-h-screen flex-col">
        <CustomCursor />
        <Page>
          <Hero2 />
          <Wrapper>
            <AboutMe />
            <RecentWork cards={cards} />
            <Testimonials items={testimonials} formUrl={REVIEW_FORM_URL} />
          </Wrapper>
        </Page>
      </div>
    </AppContext>
  );
}
