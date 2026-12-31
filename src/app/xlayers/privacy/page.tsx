export const metadata = { title: "XLayers Privacy Policy" };

const BLOCKS: string[][] = [
  [
    "h1",
    "XLayers Privacy Policy"
  ],
  [
    "p",
    "Effective date: 31 December 2026"
  ],
  [
    "p",
    "Last updated: 31 December 2026"
  ],
  [
    "p",
    "Service provider: Networks & Circuits"
  ],
  [
    "p",
    "Contact: networksandcircuits@gmail.com"
  ],
  [
    "h2",
    "1. Introduction"
  ],
  [
    "p",
    "XLayers is a music creation application that allows users to record audio, import music files, add instruments and create layered music projects."
  ],
  [
    "p",
    "This Privacy Policy explains how XLayers handles information when you use the application."
  ],
  [
    "h2",
    "2. Information We Collect"
  ],
  [
    "h3",
    "Google Authentication"
  ],
  [
    "p",
    "XLayers uses Firebase Authentication with Google Sign-In. When you sign in, Firebase may process information associated with your Google account, including:"
  ],
  [
    "li",
    "Name."
  ],
  [
    "li",
    "Email address."
  ],
  [
    "li",
    "Google account identifier."
  ],
  [
    "li",
    "Authentication information required to maintain your signed-in session."
  ],
  [
    "p",
    "This information is used to authenticate users and provide access to the application."
  ],
  [
    "h3",
    "Audio and Music Projects"
  ],
  [
    "p",
    "XLayers may access:"
  ],
  [
    "li",
    "Microphone input for audio recording."
  ],
  [
    "li",
    "Audio files selected by users for importing."
  ],
  [
    "li",
    "Locally stored recordings and music projects."
  ],
  [
    "p",
    "These recordings, imported audio files and projects are stored locally on your device. XLayers does not upload them to an online storage server."
  ],
  [
    "h2",
    "3. How We Use Information"
  ],
  [
    "li",
    "Authenticate users through Google Sign-In."
  ],
  [
    "li",
    "Maintain user authentication sessions."
  ],
  [
    "li",
    "Provide the application's music creation functionality."
  ],
  [
    "li",
    "Allow users to record and manage their audio projects locally."
  ],
  [
    "h2",
    "4. Data Sharing"
  ],
  [
    "p",
    "XLayers does not sell users' personal information."
  ],
  [
    "p",
    "Authentication information is processed through Firebase Authentication and Google Sign-In as necessary to provide authentication services."
  ],
  [
    "p",
    "Audio recordings, imported audio files and music projects are not uploaded or shared by XLayers."
  ],
  [
    "h2",
    "5. Data Storage and Security"
  ],
  [
    "p",
    "Music projects, recordings and imported audio are stored locally on the user's device. Authentication information is handled through Firebase Authentication."
  ],
  [
    "p",
    "Users are responsible for protecting access to their devices and Google accounts."
  ],
  [
    "h2",
    "6. Third-Party Services"
  ],
  [
    "li",
    "Firebase Authentication: for account authentication."
  ],
  [
    "li",
    "Google Sign-In: for Google account authentication."
  ],
  [
    "p",
    "These services are subject to Google's applicable privacy policies and terms."
  ],
  [
    "h2",
    "7. Permissions"
  ],
  [
    "li",
    "Microphone permission: to record audio."
  ],
  [
    "li",
    "Audio or media access: to allow users to select and import audio files."
  ],
  [
    "p",
    "These permissions are used to provide the application's functionality."
  ],
  [
    "h2",
    "8. Data Retention and Deletion"
  ],
  [
    "p",
    "Locally stored recordings, imported audio and music projects remain on the user's device until the user deletes them or removes the application and its associated local data."
  ],
  [
    "p",
    "Authentication information is retained by Firebase Authentication in accordance with the applicable service configuration and retention practices."
  ],
  [
    "p",
    "To request deletion of your account, visit https://networksandcircuits.online/xlayers/delete-account"
  ],
  [
    "h2",
    "9. Children's Privacy"
  ],
  [
    "p",
    "XLayers is not specifically designed to collect personal information from children. We do not knowingly collect personal information from children for purposes beyond providing the application's authentication functionality."
  ],
  [
    "h2",
    "10. Changes to This Privacy Policy"
  ],
  [
    "p",
    "We may update this Privacy Policy when application functionality or privacy practices change. Updated versions will be published on this webpage."
  ],
  [
    "h2",
    "11. Contact Us"
  ],
  [
    "p",
    "For questions or requests concerning this Privacy Policy, contact Networks & Circuits at networksandcircuits@gmail.com"
  ]
];

export default function Page() {
  return (
    <main style={{ position: 'relative', zIndex: 1, maxWidth: 720, margin: '0 auto', padding: '48px 20px', lineHeight: 1.8, overflowWrap: 'anywhere' }}>
      {BLOCKS.map(([tag, text], i) => {
        if (tag === 'li') return <div key={i} style={{ paddingLeft: 18 }}>• {text}</div>;
        const Tag = tag as 'h1' | 'h2' | 'h3' | 'p';
        return <Tag key={i} style={{ margin: tag === 'p' ? '10px 0' : '24px 0 8px' }}>{text}</Tag>;
      })}
    </main>
  );
}
