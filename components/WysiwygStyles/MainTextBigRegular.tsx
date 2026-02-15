const MainTextBigRegular = (props: any) => {
  return (
    <p
      className="main_text_big_regular"
      style={{
        fontFamily: 'proxima_nova_regular',
        fontSize: '24px',
        lineHeight: '32px',
      }}
    >
      {props.children}{' '}
    </p>
  )
}
export default MainTextBigRegular
