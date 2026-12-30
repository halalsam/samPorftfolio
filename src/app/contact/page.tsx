import Page from '@/components/Page';
import Wrapper from '@/components/Wrapper';
import CustomCursor from '@/components/custom-crusor/Cursor';
import AppContext from '@/context/globalContext';
import ContactSheet from '@/components/Contact';
import JsonLd from '@/components/JsonLd';
import { contactPageJsonLd, pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact',
  description: 'Send Sameer Khan (Sam) an enquiry about your web app, mobile app or backend, or get in touch by email, phone, LinkedIn or Instagram.',
  path: '/contact',
});

// The footer carries the same details, so it's left off this page.
export default function Contact() {
  return (
    <AppContext>
      <JsonLd data={contactPageJsonLd()} />
      <div className="flex min-h-screen flex-col">
        <CustomCursor />
        <Page showPreloader={false} showFooter={false}>
          <Wrapper>
            <ContactSheet />
          </Wrapper>
        </Page>
      </div>
    </AppContext>
  );
}
