package online.productwithrohan.smssorter.data

import android.content.Context
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

/**
 * Checks the website's download folder for a newer build. CI copies the APK and a
 * `sms-sorter-version.json` holding its versionCode (the CI run number) into
 * public/downloads/ on every master build. (The code repo is private, so GitHub release
 * assets can't be downloaded by phones.)
 * Only that small file is downloaded; nothing about the phone or its messages is sent.
 */
object UpdateChecker {
    private const val DOWNLOADS = "https://productwithrohan.online/downloads"
    const val APK_URL = "$DOWNLOADS/SmsSorter.apk"
    private const val VERSION_URL = "$DOWNLOADS/sms-sorter-version.json"

    fun installedVersion(context: Context): Long =
        context.packageManager.getPackageInfo(context.packageName, 0).longVersionCode

    /** The newest published versionCode, or null if it can't be fetched (offline, no release yet). */
    fun latestVersion(): Long? = runCatching {
        val conn = URL(VERSION_URL).openConnection() as HttpURLConnection
        conn.connectTimeout = 10_000
        conn.readTimeout = 10_000
        conn.instanceFollowRedirects = true
        try {
            if (conn.responseCode != 200) return null
            JSONObject(conn.inputStream.bufferedReader().use { it.readText() }).getLong("versionCode")
        } finally {
            conn.disconnect()
        }
    }.getOrNull()

    /** The newer versionCode if an update is available, otherwise null. */
    fun availableUpdate(context: Context): Long? {
        val latest = latestVersion() ?: return null
        return latest.takeIf { it > installedVersion(context) }
    }
}
