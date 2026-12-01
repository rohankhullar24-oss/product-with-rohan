package online.productwithrohan.smssorter.core

import kotlin.test.Test
import kotlin.test.assertEquals

class LinkifierTest {
    private fun found(s: String) = Linkifier.find(s).map { it.type to it.text }

    @Test fun urls() {
        assertEquals(listOf(LinkType.URL to "https://www.icicibank.com/offers"),
            found("Shop now: https://www.icicibank.com/offers. T&C apply"))
        assertEquals(listOf(LinkType.URL to "airtel.in/pay"), found("Pay now: airtel.in/pay"))
        assertEquals("https://bit.ly/3xYz", Linkifier.find("Click bit.ly/3xYz to know more").single().target)
        assertEquals(listOf(LinkType.URL to "www.irctc.co.in"), found("Visit www.irctc.co.in."))
    }

    @Test fun phones() {
        assertEquals(listOf(LinkType.PHONE to "+917208827563"), found("Call me on +917208827563"))
        assertEquals(listOf(LinkType.PHONE to "98765 43210"), found("Ring 98765 43210 today"))
        assertEquals(listOf(LinkType.PHONE to "1800 425 3800"), found("Customer care 1800 425 3800"))
        assertEquals("tel:+917208827563", Linkifier.find("+917208827563").single().target)
    }

    @Test fun email() {
        assertEquals(listOf(LinkType.EMAIL to "care@sbi.co.in"), found("Write to care@sbi.co.in for help"))
    }

    @Test fun ignoresBankNumbersAmountsAndMasks() {
        val salary = "Dear Customer, INR 4,69,530.00 credited to your A/c No XX0251 on 31/10/2026 through NEFT " +
            "with UTR IN42630450757857 by VALUEDRIVE TECHNOLOGIES LIMITED, INFO: BATCHID:0037 SALARY-SBI"
        assertEquals(emptyList(), found(salary))
        assertEquals(emptyList(), found("Rs.500 debited. Avl Bal Rs.12,000. Your UAN 10XXXXXXXX81 has been linked."))
        assertEquals(emptyList(), found("482913 is your OTP. Do not share."))
        assertEquals(emptyList(), found("PNR:2614458812,TRN:12192,DOJ:12-11-26"))
    }
}
