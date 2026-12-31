export const metadata = { title: "Delete your XLayers account" };

const BLOCKS: string[][] = [
  [
    "h1",
    "Delete your XLayers account"
  ],
  [
    "p",
    "XLayers is provided by Networks & Circuits."
  ],
  [
    "h2",
    "How to request deletion"
  ],
  [
    "p",
    "Email networksandcircuits@gmail.com from the Google account you use with XLayers, with the subject \"Delete my XLayers account\". We may need to verify your identity. Never send us your password."
  ],
  [
    "h2",
    "What is deleted"
  ],
  [
    "p",
    "We delete your XLayers sign-in record in Firebase Authentication, including the name, email address and account identifier held there. Copies in backup systems are removed according to the provider's retention schedule. Your Google account itself is not affected."
  ],
  [
    "h2",
    "Recordings and projects"
  ],
  [
    "p",
    "These are stored only on your device. Delete them in the app or uninstall XLayers and clear its data. Files you saved elsewhere on your device may need to be deleted separately."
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
