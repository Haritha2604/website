const Title = (props: any) => (
  <span
    className="title"
    style={{
      fontFamily: 'proxima_nova_regular',
      fontSize: '48px',
      lineHeight: '42px',
    }}
  >
    {props.children}
  </span>
)
export default Title
