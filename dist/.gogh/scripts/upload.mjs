// A null limit indicates confirmed absence. undefined indicates pending decision.
export function pendingUploadRules(rules={}) {
  return ['formats','maxBytes','maxFiles'].filter(key=>rules[key]===undefined)
}

// Use only during upload. Success confirmation depends on the service.
export function uploadProgress({loaded,total,lengthComputable}={}) {
  if (lengthComputable===false || !Number.isFinite(total) || total<=0 ||
      !Number.isFinite(loaded) || loaded<0 || loaded>total) {
    return {kind:'indeterminate'}
  }
  return {kind:'progress',value:loaded,max:total,percent:Math.floor(loaded/total*100)}
}
