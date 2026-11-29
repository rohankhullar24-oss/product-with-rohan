package online.productwithrohan.smssorter.ui

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

// A fixed blue scheme. Android's wallpaper-based colours came out almost entirely grey on
// some phones, which made the selected tab and sent messages hard to tell apart.
private val Light = lightColorScheme(
    primary = Color(0xFF3D5AFE),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFDDE1FF),
    onPrimaryContainer = Color(0xFF001257),
    secondaryContainer = Color(0xFFDDE1FF),
    onSecondaryContainer = Color(0xFF001257),
    background = Color(0xFFFCFCFF),
    surface = Color(0xFFFCFCFF),
    surfaceVariant = Color(0xFFEEF0F6),
    onSurfaceVariant = Color(0xFF4A4D5E),
    outline = Color(0xFF8A8D9E),
)
private val Dark = darkColorScheme(
    primary = Color(0xFF8C9EFF),
    onPrimary = Color(0xFF001257),
    primaryContainer = Color(0xFF2A44D6),
    onPrimaryContainer = Color(0xFFDDE1FF),
    secondaryContainer = Color(0xFF2A44D6),
    onSecondaryContainer = Color(0xFFDDE1FF),
    surfaceVariant = Color(0xFF2E3040),
    onSurfaceVariant = Color(0xFFC6C8D6),
)

@Composable
fun SmsSorterTheme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = if (isSystemInDarkTheme()) Dark else Light, content = content)
}
