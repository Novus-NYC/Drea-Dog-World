type QuoteProps = {
  text: string
  marksClassName?: string
}

// Wraps quoted text in curly marks, adding a leading ellipsis when the excerpt starts mid-sentence.
export default function Quote({ text, marksClassName }: QuoteProps) {
  const opening = /^[a-z]/.test(text) ? "…" : ""

  return (
    <>
      <span className={marksClassName}>“</span>
      {opening}
      {text}
      <span className={marksClassName}>”</span>
    </>
  )
}
