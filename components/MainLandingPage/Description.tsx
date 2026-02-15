import Button from 'components/Button'

interface Description {
  description: string
  buttonText?: string
  buttonLink?: string
}
const styles = {
  description: 'ingress large:w-[588px] desktop:pt-0 w-[100%] pt-4 tab:pt-8 max-tab:mobile_Ingress',
  button: 'laptop:text-left text-center',
}
export default function Description({ description, buttonLink, buttonText }: Description) {
  return (
    <>
      <p className={styles.description}>{description}</p>
      {/* {buttonLink && buttonText && (
                <div className={styles.button}>
                    <Button
                        variant="primary"
                        text={buttonText}
                        link={buttonLink}
                    />
                </div>
            )} */}
    </>
  )
}
