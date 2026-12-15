// Renders copy where **double asterisks** mark bold keywords
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-[#0a192f]">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export const plainText = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1");
