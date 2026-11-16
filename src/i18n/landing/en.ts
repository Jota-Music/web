import type { Landing } from "@/i18n/landing/schema";

export default {
	meta: {
		title: "Jota — your music, your rules",
		description:
			"A self-hosted music streaming app for desktop and mobile. Browse Spotify, play the audio through YouTube, and start a room over a relay you own. No cloud. No tracking. No subscriptions.",
	},
	nav: {
		features: "Features",
		tour: "In use",
		selfhost: "Self-hosted",
		github: "GitHub",
		download: "Download",
		language: "Language",
		languagePrompt: {
			title: "Language",
			body: "This site is in {current}. Switch to {device}?",
			switch: "Switch",
			keep: "Keep",
		},
	},
	hero: {
		badge: "Self-hosted music streaming",
		title: "Your music, your rules.",
		body: "A self-hosted music streaming app for desktop and mobile. Browse Spotify, play the audio through YouTube, and start a room over a relay you own.",
		promises: {
			cloud: "No cloud required",
			tracking: "No tracking",
			subscriptions: "No subscriptions",
			source: "Open source",
		},
		download: "Download Jota",
		source: "View source",
		note: "Linux · Windows · macOS · Android — free, GPL-3.0.",
		image: "Home — saved playlists from Spotify and YouTube",
	},
	features: {
		eyebrow: "Features",
		title: "Everything in one player.",
		cards: {
			sources: {
				title: "Two sources, one player",
				body: "Browse Spotify and YouTube side by side and play either from the same queue and search bar. Spotify is optional — the YouTube side works standalone.",
			},
			radio: {
				title: "Song radio",
				body: "Turn any Spotify track into a station of similar songs and play it like any other playlist.",
			},
			spotify: {
				title: "Browse Spotify",
				body: "Log in to browse playlists, albums, artists, tracks and other users' public playlists — type a song, an artist or paste a link.",
			},
			youtube: {
				title: "YouTube first-class",
				body: "Search videos, playlists and channels or paste a link. Sign in inside the app for age-restricted videos and your own private playlists, or import the session your browser already holds. If the audio match is off, fix it by hand.",
			},
			player: {
				title: "Full player",
				body: "Play/pause, seek, volume, shuffle and repeat, plus a queue you can reorder and prune. Jota preloads the upcoming tracks and picks up where you left off after a restart.",
			},
			rooms: {
				title: "Rooms",
				body: "Save a room, see who is listening, and sync queue, play/pause, position, shuffle and repeat across devices over your own WebSocket relay. Each room keeps its password and relay token, and Jota tells you when a room is full or the host left.",
			},
			media: {
				title: "Native media controls",
				body: "Media keys, lock-screen and notification controls on desktop and mobile.",
			},
			backups: {
				title: "Your library is a file",
				body: "Export every playlist, follow and saved track to a JSON file and import it on another device. Autosave writes that file to a folder or to Google Drive or Dropbox, and autoimport keeps the newer copy.",
			},
			share: {
				title: "Share a link",
				body: "Copy a Spotify or YouTube link for any track, playlist or album and paste it in a chat. Copy one anywhere and Jota offers to open it, so whoever gets it lands on the same page.",
			},
			privacy: {
				title: "Private by default",
				body: "No accounts, no telemetry, no third-party servers. Save the app log from settings when reporting a bug.",
			},
		},
		also: {
			crossPlatform: "Cross-platform, one codebase",
			updates: "Auto-update in place",
			languages: "English and Spanish",
			playlists: "Custom local playlists",
			following: "Following across sources",
			compact: "Compact player",
			discord: "Optional Discord presence",
			selection: "Multi-select in playlists",
			backdrop: "Ambient backdrop in the cover's colour",
			cloud: "Autosave to Drive or Dropbox",
			local: "Local by default",
		},
	},
	tour: {
		eyebrow: "In use",
		title: "Open it, search, press play.",
		shots: {
			home: {
				alt: "Home — saved playlists from Spotify and YouTube",
				label: "Library",
				title: "Everything you saved, on one screen.",
				body: "Saved playlists, albums, follows and song radio from Spotify and YouTube land on the same home screen, so a session starts from what you already had instead of a blank search box.",
			},
			search: {
				alt: "Search across Spotify and YouTube",
				label: "Search",
				title: "One search bar, two sources.",
				body: "Type a song, an artist or paste a link — results from Spotify and YouTube land in the same list, ready to play from the same queue.",
			},
			rooms: {
				alt: "Rooms — sync queue and play/pause across devices",
				label: "Rooms",
				title: "Listen together, over your own relay.",
				body: "Save a room, see who is listening, and sync queue, play/pause, position, shuffle and repeat across devices — through a WebSocket relay you host yourself.",
			},
		},
		relay: {
			title: "Rooms run on your relay",
			body: [
				"Syncing is the only part of Jota that talks to a server — and that server is yours. The relay lives in its own repo: one Go binary or the published Docker image, then point Jota at your own ",
				{ code: "wss://" },
				" URL.",
			],
			points: {
				code: {
					title: "Save a room, join by code",
					body: "The host shares a short room code and anyone holding it joins, with an optional room password on top. Jota saves the rooms you join along with their relay token, so checking one or getting back in never means retyping anything.",
				},
				catchup: {
					title: "Late joiners catch up",
					body: "The relay caches the last playback state and syncs clocks, so a reconnect or a new device lands on the same beat instead of starting cold.",
				},
				tune: {
					title: "Tune it or lock it",
					body: [
						"Environment variables for the guest cap, room lifetime and play lead. ",
						{ code: "AUTH_TOKEN" },
						" keeps the socket private; put Caddy or nginx in front for TLS.",
					],
				},
			},
			cta: "Jota-Music/relay",
		},
		download: "Try it — download Jota",
	},
	selfhost: {
		eyebrow: "Self-hosted",
		title: "Your library is a file you own.",
		body: "Jota keeps playlists, follows and settings in a single JSON file. It stays on your device until you decide where it goes — a folder, a synced drive, or nowhere at all.",
		points: {
			file: {
				title: "One JSON file",
				body: [
					"Export and import it by hand from settings, or let the app write ",
					{ code: "jota.backup.json" },
					" for you.",
				],
			},
			autosave: {
				title: "Autosave and autoimport",
				body: "Point it at a folder — Syncthing, an SD card — or at a Google Drive or Dropbox account. Every device reads the newest copy, so the library follows you without an account on our side.",
			},
			pass: {
				title: "Session pass, optional",
				body: "Set the same pass on every device and the Spotify and YouTube sessions travel encrypted inside the file. Leave it empty and they stay on that device.",
			},
		},
		note: "The file carries your relay address and its token in plain text, so keep it somewhere you trust: anyone who can open it can use them.",
	},
	download: {
		eyebrow: "Download",
		title: "Pick your platform.",
		body: [
			"Grab a build straight from here — no signup, no detours. Jota checks for updates on launch and installs them in place on AppImage, macOS ",
			{ code: ".app" },
			", Windows per-user and Android.",
		],
		rows: {
			linux: {
				platform: "Linux",
				artifacts: {
					"jota.deb": ".deb",
					"jota.rpm": ".rpm",
					"jota-x86_64.AppImage": ".AppImage",
					"jota.flatpak": ".flatpak",
					"jota.pkg.tar.zst": "Arch",
				},
				note: "AppImage updates in place",
			},
			android: {
				platform: "Android",
				artifacts: { "jota.apk": ".apk" },
				note: "Updates in place on launch",
			},
			windows: {
				platform: "Windows",
				artifacts: { "jota-amd64-installer.exe": "installer .exe" },
				note: "Per-user installs in place",
			},
			macos: {
				platform: "macOS",
				artifacts: { "jota.dmg": "universal .dmg" },
				note: "Updates in place on launch",
			},
		},
		legal: [
			"Windows ",
			{ code: ".exe" },
			" and macOS ",
			{ code: ".dmg" },
			" are unsigned — SmartScreen and Gatekeeper may flag them. Checksums are in ",
			{ link: "sums", label: "SHA256SUMS" },
			", and every past version lives on the ",
			{ link: "releases", label: "releases page" },
			".",
		],
		warning: [
			"Jota is a hobby project by @salvadorsru. The app is not code-signed, but it is safe: Jota is open source, so anyone can review its code. Since the app is completely free and generates no revenue, I prefer to dedicate my resources to improving the app rather than paying for code-signing certificates. On some devices, the system may warn you against installing it — you can safely ignore that warning.",
		],
	},
	faq: {
		eyebrow: "FAQ",
		title: "Common questions.",
		label: "Frequently asked questions",
		items: [
			{
				q: "Does Jota work without Spotify?",
				a: "Yes. Spotify is optional — the YouTube side works standalone. You can browse YouTube, create playlists, and listen without any Spotify account.",
			},
			{
				q: "Can I edit a Spotify or YouTube playlist in Jota?",
				a: "No. Saved Spotify and YouTube playlists are read-only mirrors: edit them in Spotify or YouTube and Jota picks the changes up the next time the playlist loads. For lists of your own, use local playlists — they mix Spotify and YouTube tracks and reorder by dragging.",
			},
			{
				q: "Is my data sent to any servers?",
				a: "Not to ours. There are no accounts, no telemetry and no third-party analytics, and playback is fetched at runtime from your own session. The only server Jota talks to is the relay you host for Rooms, and autosave only reaches Google Drive or Dropbox if you turn it on — the default is local. Note that the backup file carries your relay address and its token in plain text.",
			},
			{
				q: "Can I take my library with me?",
				a: "Yes. Playlists, follows, saved tracks and settings live in a single jota.backup.json file: export and import it by hand from settings, or point autosave at a folder, Google Drive or Dropbox and let autoimport keep the newest copy on every device. Set an optional session pass and the Spotify and YouTube sessions travel encrypted inside the file; leave it empty and they stay on that device.",
			},
			{
				q: "Why does Windows / macOS warn me about the download?",
				a: "The Windows .exe and macOS .dmg are unsigned, so SmartScreen and Gatekeeper may flag them. This is a known limitation of hobby-project releases.",
			},
			{
				q: "How do updates work?",
				a: "On AppImage, macOS .app, Windows per-user and Android, Jota checks GitHub releases on launch and installs itself in place with SHA256SUMS verification. Other channels fall back to the releases page.",
			},
			{
				q: "What are Rooms?",
				a: "Rooms sync queue, play/pause, position, shuffle and repeat across devices over your own WebSocket relay. See who's listening in real time. You run the relay yourself via Jota-Music/relay.",
			},
			{
				q: "Can my Spotify or YouTube account be blocked?",
				a: "It can. Spotify may block an account connected through a third-party client like Jota, and signing a Google account in to play audio can get that account banned by Google. Jota warns you at that point: use accounts you can afford to lose, ideally secondary ones. Browsing YouTube signed out carries none of that.",
			},
			{
				q: "Is Jota official?",
				a: "No. Jota is an independent, unofficial client. Not affiliated with, endorsed or sponsored by Spotify AB, Google LLC or any music label.",
			},
		],
		more: [
			"Something missing or unclear? Open an ",
			{ link: "issues", label: "issue" },
			".",
		],
	},
	stories: {
		eyebrow: "Story",
		title: "Share Jota in your stories.",
		body: "A ready-made Instagram image with the app in a nutshell and a real screenshot of the player.",
		imageBody:
			"Self-hosted music streaming.\nSpotify and YouTube in one player,\nrooms over a relay you own.",
		imageLink: "LINK HERE",
		download: "Download PNG",
		share: "Share",
		instagram: "Share on Instagram",
		hint: "1080 × 1920 PNG, no watermark.",
		instructions: "Share on Instagram",
		intro: "Enjoyed the app? Share it in a tap with a ready-made story.",
		free: "Free & open source",
		step1: "Copy the link to your clipboard.",
		step2: "Download the story image.",
		step3: "Open Instagram, create a story, add the image and paste the link.",
		copy: "Copy link",
		copied: "Copied",
	},
	footer: {
		headline: ["No cloud.", "No tracking.", "No subscriptions."],
		links: {
			github: "GitHub",
			releases: "Releases",
			relay: "Relay",
			stories: "Share a story",
			warp: "WARP guide",
		},
		github: "Jota on GitHub",
		notice:
			"Jota is an independent, unofficial client. Not affiliated with, endorsed or sponsored by Spotify AB, Google LLC or any music label. Playback is fetched at runtime from your own session; streamed audio belongs to its rights holders.",
		credit: [
			"Developed by ",
			{ link: "author", label: "salvadorsru" },
			" · ",
			{ link: "license", label: "GPL-3.0" },
			" · © 2026",
		],
	},
} satisfies Landing;
