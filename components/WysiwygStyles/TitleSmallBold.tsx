const TitleSmallBold = (props: any) => (
  <span
    className="title_small_bold mb-[2px]"
    style={{
      fontFamily: 'proxima_nova_semiBold',
      fontSize: '26px',
      fontWeight: '600',
    }}
  >
    {props.children}{' '}
  </span>
)

export default TitleSmallBold
