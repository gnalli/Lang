export function fallbackCopyText(text: string): boolean {
    if (typeof document === "undefined") return false
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "fixed"
    textarea.style.top = "0"
    textarea.style.left = "-9999px"
    textarea.style.opacity = "0"
    document.body.appendChild(textarea)

    const selection = document.getSelection()
    const previousRange =
        selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null

    textarea.focus({ preventScroll: true })
    textarea.select()
    textarea.setSelectionRange(0, text.length)

    let ok = false
    try {
        ok = document.execCommand("copy")
    } catch {
        ok = false
    } finally {
        document.body.removeChild(textarea)
        if (selection && previousRange) {
            selection.removeAllRanges()
            selection.addRange(previousRange)
        }
    }

    return ok
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
    if (typeof navigator !== "undefined" && typeof navigator.clipboard?.writeText === "function") {
        try {
            await navigator.clipboard.writeText(text)
            return true
        } catch {
            // Fall through to execCommand fallback for non-HTTPS or restricted contexts
        }
    }
    return fallbackCopyText(text)
}
