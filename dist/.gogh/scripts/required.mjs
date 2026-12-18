// One Boolean entry per applicable field, in the order of the form.
export function requiredIndicators(fields) {
  if (!Array.isArray(fields) || fields.some(value => typeof value !== 'boolean')) {
    throw new TypeError('Report true or false for each applicable field.')
  }
  const required = fields.filter(Boolean).length
  const optional = fields.length - required
  const markRequired = required > 0 && required < optional
  const markOptional = optional > 0 && required >= optional
  const notice = markRequired ? '* indicates a required field.'
    : optional && !required ? 'All fields are optional.' : ''
  return {
    notice,
    markers: fields.map(value => value
      ? (markRequired ? '*' : '')
      : (markOptional ? '(optional)' : ''))
  }
}
