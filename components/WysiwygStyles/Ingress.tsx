const Ingress = (props: any) => (
  <span
    className="ingress mb-[28px]"
    style={{
      fontFamily: 'proxima_nova_regular',
      fontSize: '26px',
      lineHeight: '36px',
    }}
  >
    {props.children}
  </span>
)
export default Ingress
