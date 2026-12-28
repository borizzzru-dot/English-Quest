import java.io.File
import java.security.MessageDigest
import java.util.zip.ZipFile

plugins {
    id("com.android.application")
}

android {
    namespace = "ru.borizzzru.englishquestkids"
    compileSdk {
        version = release(37) {
            minorApiLevel = 1
        }
    }
    defaultConfig {
        applicationId = "ru.borizzzru.englishquestkids"
        minSdk = 26
        targetSdk = 36
        versionCode = 9
        versionName = "1.3.0"
    }
    buildFeatures { buildConfig = true }

    val releaseKeystore = providers.environmentVariable("EQ_KEYSTORE_FILE").orNull
    if (releaseKeystore != null) {
        signingConfigs.create("release") {
            storeFile = file(releaseKeystore)
            storePassword = providers.environmentVariable("EQ_KEYSTORE_PASSWORD").get()
            keyAlias = "english-quest-kids"
            keyPassword = storePassword
        }
    }
    buildTypes {
        debug { applicationIdSuffix = ".debug"; versionNameSuffix = "-debug" }
        release {
            signingConfig = signingConfigs.findByName("release")
            isMinifyEnabled = false
            isShrinkResources = false
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("androidx.activity:activity:1.13.0")
    implementation("androidx.core:core:1.19.0")
    implementation("androidx.webkit:webkit:1.18.0")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20240303")
}

// Keep 2293 offline audio files in one versioned pack for efficient repository uploads.
// The variant API wires the verified generated assets directory into the APK merge task.
abstract class UnpackVoiceAssets : org.gradle.api.DefaultTask() {
    @get:org.gradle.api.tasks.InputFiles
    @get:org.gradle.api.tasks.PathSensitive(org.gradle.api.tasks.PathSensitivity.NAME_ONLY)
    abstract val voiceParts: org.gradle.api.file.ConfigurableFileCollection

    @get:org.gradle.api.tasks.InputFile
    @get:org.gradle.api.tasks.PathSensitive(org.gradle.api.tasks.PathSensitivity.NONE)
    abstract val archiveSha: org.gradle.api.file.RegularFileProperty

    @get:org.gradle.api.tasks.OutputDirectory
    abstract val outputDirectory: org.gradle.api.file.DirectoryProperty

    @org.gradle.api.tasks.TaskAction
    fun unpack() {
        val parts = voiceParts.files.sortedBy { it.name }
        require(parts.size in 1..64 && parts.map { it.name } ==
            parts.indices.map { "part-%04d.bin".format(it) } &&
            parts.all { it.isFile && it.length() in 1L..(2L * 1024 * 1024) } &&
            parts.sumOf { it.length() } <= 32L * 1024 * 1024) { "Incomplete voice archive parts" }
        val pack = File(temporaryDir, "voice-assets.zip")
        val expected = archiveSha.get().asFile.readText().trim()
        val digest = MessageDigest.getInstance("SHA-256")
        pack.outputStream().use { output ->
            for (part in parts) part.inputStream().use { input ->
                val buffer = ByteArray(32 * 1024)
                var size = input.read(buffer)
                while (size != -1) {
                    digest.update(buffer, 0, size)
                    output.write(buffer, 0, size)
                    size = input.read(buffer)
                }
            }
        }
        val actual = digest.digest().joinToString("") { "%02x".format(it.toInt() and 255) }
        require(expected.matches(Regex("[a-f0-9]{64}")) && expected == actual) {
            "Offline voice archive checksum does not match"
        }
        val dest = outputDirectory.get().asFile
        ZipFile(pack).use { zip ->
            val entries = zip.entries().asSequence().toList()
            require(entries.size == 2293 && entries.map { it.name }.toSet().size == 2293) {
                "Unexpected number of audio files"
            }
            require(entries.all {
                !it.isDirectory && it.name.matches(Regex("audio/(en|ru)/[0-9]{4}\\.mp3")) &&
                    it.size in 1L..(2L * 1024 * 1024)
            } && entries.sumOf { it.size } <= 32L * 1024 * 1024) {
                "Unsafe or invalid voice archive entries"
            }
            // Only the AGP-assigned generated output directory is replaced.
            dest.deleteRecursively()
            dest.mkdirs()
            for (entry in entries) {
                val target = File(dest, "www/" + entry.name)
                target.parentFile.mkdirs()
                val count = zip.getInputStream(entry).use { input ->
                    target.outputStream().use { output -> input.copyTo(output) }
                }
                require(count == entry.size) { "Truncated audio file: ${entry.name}" }
            }
        }
    }
}

androidComponents {
    onVariants(selector().all()) { variant ->
        val name = variant.name.replaceFirstChar { it.uppercase() }
        val generated = tasks.register<UnpackVoiceAssets>("unpack${name}VoiceAssets") {
            voiceParts.from(fileTree("voice-assets-parts") { include("part-*.bin") })
            archiveSha.set(layout.projectDirectory.file("voice-assets.sha256"))
        }
        variant.sources.assets?.addGeneratedSourceDirectory(generated, UnpackVoiceAssets::outputDirectory)
    }
}
