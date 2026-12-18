export function tableStyle({context, container, override}) {
  if (override) return override
  if (['card','dialog','drawer'].includes(container)) return 'minimal'
  if (['main','dense-admin'].includes(context)) return 'minimal'
  if (['dashboard','editorial','products','pricing'].includes(context)) return 'contained'
  return null
}
