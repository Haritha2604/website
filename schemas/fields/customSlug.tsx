const BASE_URL = 'https://example.com'

const CustomUrlInput = (props: any) => {
  const { value, onChange } = props

  // Get the slug value
  const slug = value?.slug?.current
  // Generate the URL dynamically
  const generatedUrl = slug ? `${BASE_URL}/${slug}` : ''

  return (
    <div>
      <input
        type="text"
        value={generatedUrl}
        readOnly // Make the URL read-only so the user can't modify it
        onChange={() => {}} // Don't allow direct modification
        style={{
          width: '100%',
          padding: '8px',
          marginTop: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          backgroundColor: '#f9f9f9',
        }}
      />
      <small style={{ color: 'gray' }}>This URL is auto-generated based on the slug.</small>
    </div>
  )
}

export default CustomUrlInput
