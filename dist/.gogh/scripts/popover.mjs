// Model for the controlled state. The form keeps the values up to explicit discard.
export function popoverStep(state, action) {
  if (state==='closed') return action==='trigger'?'editing':'closed'
  if (state==='confirm') {
    if (action==='discard') return 'closed'
    if (action==='cancel'||action==='Escape') return 'dirty'
    return 'confirm'
  }
  if (action==='edit') return 'dirty'
  if (action==='saved') return 'closed'
  if (['Escape','outside','trigger'].includes(action))
    return state==='dirty'?'confirm':'closed'
  return state
}
