export const metadata = {
  title: "XLayers Terms of Service",
  description: "Terms governing the use of XLayers music creation application."
};

const BLOCKS: string[][] = [
  ["h1", "XLayers Terms of Service"],
  ["p", "Effective date: 31 December 2026"],
  ["p", "Last updated: 31 December 2026"],
  ["p", "Service provider: Networks & Circuits"],
  ["p", "Contact: networksandcircuits@gmail.com"],

  ["h2", "1. Acceptance of Terms"],
  ["p", "By downloading, accessing or using XLayers, you agree to these Terms of Service. If you do not agree, please do not use the application."],

  ["h2", "2. About XLayers"],
  ["p", "XLayers is a music creation application that allows users to record audio, import audio files, add instruments and create layered music projects."],

  ["h2", "3. User Accounts"],
  ["p", "XLayers uses Firebase Authentication with Google Sign-In. You are responsible for maintaining the security of your Google account and any device used to access XLayers."],
  ["p", "You must provide an account that you are authorized to use. You are responsible for activity performed through your account."],

  ["h2", "4. User Content and Music Projects"],
  ["p", "You retain ownership of the recordings, imported audio and other original content you create or bring into XLayers, subject to any rights belonging to third parties."],
  ["p", "You are responsible for ensuring that you have the necessary rights and permissions to use any audio files, recordings, samples or other materials you import."],
  ["p", "Your recordings, imported audio and music projects are stored locally on your device. You are responsible for maintaining your own backups."],

  ["h2", "5. Acceptable Use"],
  ["p", "You agree not to:"],
  ["li", "Use XLayers for unlawful activities."],
  ["li", "Import or distribute content that infringes another person's intellectual property rights."],
  ["li", "Attempt to interfere with, damage or compromise the application or its services."],
  ["li", "Reverse engineer or misuse the application in violation of applicable law."],

  ["h2", "6. Intellectual Property"],
  ["p", "The XLayers application, its branding, interface, software and associated materials are owned by Networks & Circuits or its licensors and are protected by applicable intellectual property laws."],
  ["p", "These Terms do not transfer ownership of the application or its intellectual property to you."],

  ["h2", "7. Availability and Updates"],
  ["p", "We may update, modify, improve or discontinue parts of XLayers as the application develops. We do not guarantee that every feature will always be available or uninterrupted."],

  ["h2", "8. Data and Privacy"],
  ["p", "Your use of XLayers is also governed by our Privacy Policy, which explains how authentication information and locally stored audio projects are handled."],
  ["p", "Privacy Policy: https://networksandcircuits.online/xlayers/privacy"],

  ["h2", "9. Disclaimer"],
  ["p", "XLayers is provided on an as-available basis. To the extent permitted by applicable law, Networks & Circuits makes no warranties that the application will be uninterrupted, error-free or suitable for every particular purpose."],

  ["h2", "10. Limitation of Liability"],
  ["p", "To the extent permitted by applicable law, Networks & Circuits will not be liable for indirect, incidental or consequential losses arising from the use of XLayers, including loss of locally stored recordings or projects. Users should maintain backups of important content."],

  ["h2", "11. Termination"],
  ["p", "You may stop using XLayers at any time and uninstall the application. We may restrict or terminate access where necessary to address misuse, security concerns or legal requirements."],

  ["h2", "12. Changes to These Terms"],
  ["p", "We may revise these Terms as XLayers develops. Updated Terms will be published on this webpage. Continued use of the application after changes take effect constitutes acceptance of the revised Terms, where permitted by law."],

  ["h2", "13. Governing Law"],
  ["p", "These Terms are governed by the applicable laws of Kenya, without limiting any mandatory consumer protections that may apply in your jurisdiction."],

  ["h2", "14. Contact Us"],
  ["p", "For questions about these Terms, contact Networks & Circuits at networksandcircuits@gmail.com."]
];

export default function Page() {
  return (
    <main style={{
      position: "relative",
      zIndex: 1,
      maxWidth: 720,
      margin: "0 auto",
      padding: "48px 20px",
      lineHeight: 1.8,
      overflowWrap: "anywhere"
    }}>
      {BLOCKS.map(([tag, content], i) => {
        if (tag === "li") {
          return <div key={i} style={{ paddingLeft: 18 }}>• {content}</div>;
        }

        const Tag = tag as "h1" | "h2" | "p";
        return (
          <Tag
            key={i}
            style={{
              margin: tag === "p" ? "10px 0" : "24px 0 8px"
            }}
          >
            {content}
          </Tag>
        );
      })}
    </main>
  );
}
