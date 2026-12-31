import { KnownLanguage } from "./languages";

export interface ProjectInfo {
  title: string;
  description: string;
  tags: string[];
  languages: readonly KnownLanguage[];
  image?: string;
  projectURL: string;
  websiteURL?: string;
}

export const projectData: ProjectInfo[] = [
  {
    title: "Recorder App",
    description:
      "A fully-featured Android audio recorder for capturing, organizing, editing, transcribing, and playing back audio — entirely on-device. Supports multiple codecs and configurable recording quality, background recording with foreground services and persistent notification controls, interactive waveform-based trimming, on-device transcriptions, and home-screen widgets.",
    tags: [
      "Android",
      "Jetpack Compose",
      "Material 3",
      "On-Device AI",
      "Widgets",
      "Waveform Editing",
    ],
    languages: [KnownLanguage.Kotlin],
    projectURL: "https://github.com/tuuhin/RecorderApp",
    websiteURL: "https://tuuhin.github.io/RecorderApp/",
  },
  {
    title: "TalkDraft",
    description:
      "A local-first, privacy-first AI audio transcription and note-taking app for Android and iOS, built with Kotlin Multiplatform and Compose Multiplatform. On-device speech-to-text runs through Whisper with ONNX Runtime, keeping recordings, transcripts, and notes entirely on the device — no cloud services and no accounts required.",
    tags: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Whisper",
      "ONNX Runtime",
      "Local-First",
      "On-Device AI",
    ],
    languages: [KnownLanguage.Kotlin],
    projectURL: "https://github.com/tuuhin/TalkDraft",
  },
  {
    title: "BluePad",
    description:
      "An offline-first sketch and note-taking application for Android and Windows built with Kotlin Multiplatform and Compose Multiplatform. Implements proximity-based device discovery and peer-to-peer sketch synchronization over Bluetooth Low Energy, without cloud services or internet connectivity, with trusted-device pairing and encrypted local storage.",
    tags: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "BLE",
      "C++",
      "Offline-First",
    ],
    languages: [KnownLanguage.Kotlin],
    projectURL: "https://github.com/tuuhin/BluePad",
  },
  {
    title: "Bluetooth Android App",
    description:
      "This Bluetooth Android Terminal App facilitates interaction with Bluetooth and Bluetooth Low Energy (BLE) devices. The app provides a user-friendly interface to manage connections, interact with devices.",
    tags: ["Android", "Bluetooth", "BLE", "BluetoothController"],
    languages: [KnownLanguage.Kotlin],
    projectURL: "https://github.com/tuuhin/BTAndroidApp",
  },
  {
    title: "KMP Battery Manager",
    description:
      "An open-source Kotlin Multiplatform library and sample application for accessing battery status and power metrics across Android, iOS, macOS, Linux, and Windows. Platform-specific battery APIs are abstracted through Kotlin's expect/actual mechanism, exposing a consistent API with Coroutines and Flow for asynchronous battery-state observation.",
    tags: [
      "Kotlin Multiplatform",
      "Kotlin/Native",
      "Coroutines",
      "Flow",
      "Nucleus Plugin",
    ],
    languages: [KnownLanguage.Kotlin],
    projectURL: "https://github.com/tuuhin/KmpBattery",
  },
];
