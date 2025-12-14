;(function () {
  function asText(args) {
    try {
      return Array.prototype.slice.call(args).map(function (a) {
        if (typeof a === 'string') return a
        if (a && typeof a === 'object' && 'message' in a) {
          try { return String(a.message) } catch (e) { return '' }
        }
        try { return String(a || '') } catch (e) { return '' }
      })
        .join(' ')
        .toLowerCase()
    } catch (e) {
      return ''
    }
  }
  function match(text) {
    if (!text) return false
    if (text.indexOf('net::err_aborted') > -1 && text.indexOf('?_rsc=') > -1) return true
    if (text.indexOf('aborterror') > -1 && text.indexOf('fetchserverresponse') > -1) return true
    return false
  }
  var origErr = console.error
  var origWarn = console.warn
  console.error = function () {
    var t = asText(arguments)
    if (match(t)) return
    return origErr.apply(console, arguments)
  }
  console.warn = function () {
    var t = asText(arguments)
    if (match(t)) return
    return origWarn.apply(console, arguments)
  }
})()
