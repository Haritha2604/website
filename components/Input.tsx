import { InputField } from 'lib/types'
const styles = {
  container: '',
  label: 'main_text_small_regular text-main_text',
  input:
    'text-dark_blue bg-background_light_blue w-full h-[42px] px-[20px] py-[12px] rounded-[4px] border border-main_text ',
  checkboxContainer: 'flex items-start gap-[10px]',
  checkbox:
    'text-dark_blue bg-background_light_blue w-[20px] h-[20px] px-[20px] py-[12px] rounded-[4px] border border-main_text ',
}
export default function Input(props: InputField) {
  const { name, placeholder, required, type, options } = props
  if (type === 'dropdown')
    return (
      <div>
        <label className={styles.label}>
          {name} {required && <span>*</span>}{' '}
        </label>
        <select className={styles.input} required={required}>
          <option>{placeholder}</option>
          {options?.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
        {placeholder}
      </div>
    )
  else if (type === 'checkbox')
    return (
      <div className={styles.checkboxContainer}>
        <input className={styles.checkbox} required={required} type={type} />
        <label className={styles.label}>{placeholder}</label>
      </div>
    )
  else
    return (
      <div>
        <label className={styles.label}>
          {name} {required && <span>*</span>}{' '}
        </label>
        <input className={styles.input} placeholder={placeholder} required={required} type={type} />
      </div>
    )
}
