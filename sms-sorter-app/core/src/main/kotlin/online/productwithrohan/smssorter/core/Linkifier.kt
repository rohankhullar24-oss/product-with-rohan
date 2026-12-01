package online.productwithrohan.smssorter.core

enum class LinkType { URL, PHONE, EMAIL }

/** A tappable span inside a message. [target] is what to open/dial/email; [start] until [end] is the visible text. */
data class DetectedLink(val type: LinkType, val start: Int, val end: Int, val text: String, val target: String)

/** Finds links, phone numbers and email addresses in SMS text, the way Indian messages write them. */
object Linkifier {
    private val email = Regex("""(?<![\w.+-])[\w.+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}""")

    // http(s) links, www. links, and bare domains with a path or common TLD ("airtel.in/pay", "bit.ly/x1").
    private val url = Regex(
        """(?i)\b(?:https?://[^\s<>"]+|www\.[^\s<>"]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9-]+)*\.(?:com|in|co|org|net|io|ly|me|app|gov\.in|co\.in|info)(?:/[^\s<>"]*)?)""",
    )

    // Indian mobiles (+91 / 0 prefix optional, starts 6-9), toll-free 1800 numbers. Never part of a longer digit run.
    private val phone = Regex(
        """(?<![\dA-Za-z])(?:(?:\+91|0091|\b91|\b0)[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)|(?<!\d)1800[\s-]?\d{3,4}[\s-]?\d{3,4}(?!\d)""",
    )

    private val trailingPunct = ".,;:!?)]}'\""

    fun find(text: String): List<DetectedLink> {
        val out = mutableListOf<DetectedLink>()
        fun overlaps(s: Int, e: Int) = out.any { s < it.end && e > it.start }

        email.findAll(text).forEach { m ->
            out += DetectedLink(LinkType.EMAIL, m.range.first, m.range.last + 1, m.value, "mailto:${m.value}")
        }
        url.findAll(text).forEach { m ->
            var v = m.value
            while (v.isNotEmpty() && v.last() in trailingPunct) v = v.dropLast(1)
            val s = m.range.first
            val e = s + v.length
            // Skip things like "Rs.500" or "A/c" that only look like domains, and anything inside an email.
            if (v.length < 4 || overlaps(s, e) || v.none(Char::isLetter)) return@forEach
            val target = if (v.startsWith("http", ignoreCase = true)) v else "https://$v"
            out += DetectedLink(LinkType.URL, s, e, v, target)
        }
        phone.findAll(text).forEach { m ->
            val s = m.range.first
            val e = m.range.last + 1
            if (overlaps(s, e)) return@forEach
            val digits = m.value.filter { it.isDigit() || it == '+' }
            out += DetectedLink(LinkType.PHONE, s, e, m.value, "tel:$digits")
        }
        return out.sortedBy { it.start }
    }
}
