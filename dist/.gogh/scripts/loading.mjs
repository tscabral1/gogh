// Use one instance per submission action. The caller renders state and handles errors.
export function createSubmission(render, delay = 200) {
  let pending
  return function submit(operation) {
    if (pending) return pending
    let timer
    const {promise, resolve, reject} = Promise.withResolvers()
    pending = promise.finally(() => {
      clearTimeout(timer)
      pending = undefined
      render({busy:false, visible:false})
    })
    try {
      render({busy:true, visible:false})
      timer = setTimeout(() => render({busy:true, visible:true}), delay)
      resolve(operation())
    } catch (error) {
      reject(error)
    }
    return pending
  }
}
