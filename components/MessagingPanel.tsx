interface Quote {
  quote: string
}

const style = {
  container: 'flex  items-center max-w-[629px] m-auto ',

  quoteText: 'title_medium_bold  text-center',
}

const MessagingPanel: React.FC<Quote> = ({ quote }) => {
  return (
    <div className={style.container}>
      <span className={style.quoteText}>{quote}</span>
    </div>
  )
}

export default MessagingPanel
