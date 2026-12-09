import { InstallPWAButton } from "@/components/layout/InstallPWAButton"

export const ChangeLogs = {
	"1.0.0": [
		"Chiz.Pink Release - Your pinkest NTE companion!",
		"Optimized for all screens, use Chiz.Pink right on your browser with end-to-end encrypted cloud sync. (Read <link href='/privacy'>Privacy Policy</> for more info)",
		<>
			{"Also available as a PWA: "}
			<InstallPWAButton key={"PWA Button"} type="link">
				{"Install as App"}
			</InstallPWAButton>
			{"."}
		</>,
		"<ntetag>NTE</> Up to date with <itag color='#72abea'>Patch 1.4</>",
		"<ntetag>NTE</> Characters added: Blackbird & Akane Rin",
		"<ntetag>NTE</> Arcs added: Crime and Punishment & Far Side of the Moon",
		"<ntetag>NTE</> Preview Characters: Elyms & Exe",
		"<tag>NEW</> Inventory & Currencies Tracker",
		"<tag>NEW</> Characters/Arcs/Hybrid Ascension Planners",
		"<tag>NEW</> Dashboard for Quick Access",
		"<tag>NEW</> Character Pixels & City Stamina Tracker",
		"<tag>NEW</> Quick claim Daily Participation Tasks rewards",
		"<tag>NEW</> Interactive Events Calendar",
		"<tag>NEW</> Activity & Events Checklist",
		"<tag>NEW</> Wish & Pity Tracker w/ stats",
		"<tag>NEW</> Arc and Character catalog",
		"<tag>NEW</> Cloud sync w/ Google Sign-in",
		"<tag>NEW</> Third-party data import",
	],
	"1.1.0": [
		"Chiz.Pink has moved to its own home: <link href='https://chiz.pink'>chiz.pink</>! Open the old address once and your data comes along with you.",
		"<tag>NEW</> Custom checklist tasks - add your own daily, weekly, bi-weekly, monthly or seasonal tasks with a title and description",
	],
	"1.1.1": [
		"<ntetag>NTE</> Events Added for <itag color='#ab9dec'>Patch 1.5</>",
		"<ntetag>NTE</> Preview Arcs: Echoes on Hold & Dotted Horizon",
		"<ntetag>NTE</> Added Weekly Boss material: Hollowflower Seed",
		"<tag>NEW</> Elyms & Exe can now be added in the planner",
	],
	"1.2.0": [
		'Version 1.5 ("Once Upon a Glitched Call") is finally here!!',
		"<ntetag>NTE</> Up to date with <itag color='#ab9dec'>Patch 1.5</>",
		"<ntetag>NTE</> Characters added: Elyms, with her full kit & Exe, with his partial kit",
		"<ntetag>NTE</> Arcs added: Echoes on Hold & Dotted Horizon",
		"<ntetag>NTE</> Gacha cosmetic rewards added: Drifting Petals (Elyms), Joy Buoy (Elyms) & Hand of Y (Exe)",
		"<ntetag>NTE</> Added names for the next BTR circles: Convergence & Heartforge",
		"<tag>NEW</> One-click pull import - the Import in Chiz.Pink button in <link href='https://github.com/RishiMenon2004/nte-exporter/releases/latest'>NTE History Exporter</> sends your pulls straight here",
		"<tag>NEW</> The planner now calculates with Heterogeneous Units & Expansion Cores once your lower tier materials run out",
		"<tag>NEW</> Short intros on each tool page the first time you open it",
		"<tag>NEW</> Help translate Chiz.Pink into your language on <link href='https://hosted.weblate.org/engage/chiz-pink/'>Weblate</>, no coding needed (also under Settings > Language)",
		"<tag color='#ffbd47'>FIX</> Akane Rin & Hathor ability text updated for 1.5",
		"<tag color='#ffbd47'>FIX</> Fixed rate-up pulls made just before or after a banner's listed times not being recognised as rate-ups",
	],
	"1.2.1": [
		"<ntetag>NTE</> Event added: Open Roads Ahead Mystery Box",
		"The Pull Tracker is getting some love <3 Here's a few QoL features you guys might like:",
		"<tag>NEW</> Refreshed Pull Tracker layout",
		"<tag>NEW</> You can now manually log pulls",
		"<tag>NEW</> Pulls now show some basic stats for each banner type",
		"<tag>NEW</> Pulls are now grouped by the specific banner they were made on (This only works with the latest version of NTE Exporter)",
		"<tag>NEW</> Edit any pull - Right click, or tap and hold to edit",
		"<tag>NEW</> Click a Recent S-Rank to jump to it in your pull history",
		"<tag color='#ffbd47'>FIX</> Performance improvements in the Pull Tracker for large histories",
	],
	"1.2.2": [
		"<ntetag>NTE</> Character Forecasts: Nitsa & Ellie",
		"<tag>NEW</> Chiz.Pink is now available in Português (Brasil)! Switch under Settings > Language",
		"<tag>NEW</> The planner now uses your Material Selection Boxes as substitutes",
		"<tag>NEW</> Character pages now show their banner history",
		"<tag>NEW</> A sync notice now shows while your cloud data loads for the first time",
		"<tag color='#ffbd47'>FIX</> Tooltips no longer go off the edge of the screen",
	],
	"1.2.3": [
		"Big under-the-hood performance & stability update across the whole site!",
		"<tag>NEW</> Error messages now let you know if an import, backup, or cloud sync fails instead of failing silently",
		"<tag color='#ffbd47'>FIX</> Pages and images load noticeably faster, and editing in the Inventory and Planner feels smoother",
		"<tag color='#ffbd47'>FIX</> Fixed offline mode and opening the installed app in Português (Brasil), and Character & Arc pages now work offline too",
		"<tag color='#ffbd47'>FIX</> Fixed pulls sometimes not saving when imported or edited right after opening the site while cloud sync was still loading",
		"<tag color='#ffbd47'>FIX</> Importing a backup file now properly warns you before overwriting saved pull history",
	],
	"1.2.4": [
		"<tag>NEW</> Direct <link href='/migrate/ntewiz'>NTEWiz Migration Tool</> - move your saved NTEWiz characters, arcs, inventory, stamina, and pull history straight into Chiz.Pink without needing a backup file",
		"<tag>NEW</> NTEWiz backup JSON imports now include your pull history too (migrated pulls show an NTEWiz tag in place of dice rolls)",
		"<tag color='#ffbd47'>FIX</> Splash screen cards no longer overlap page toolbars and intro boxes",
	],
	"1.2.5": [
		"<tag>NEW</> Select multiple pulls at once to delete them in the Pull Tracker",
		"<tag>NEW</> Swipe down to close material drawers on mobile, plus quick tips for editing pulls and checking materials",
		"<tag color='#ffbd47'>FIX</> Fixed manual pull rows overflowing on smaller screens, and improved touch editing",
		"<tag color='#ffbd47'>FIX</> Faster page loads on mobile, and dismissed update notices no longer pop back up when switching pages",
	],
	"1.2.6": [
		"<ntetag>NTE</> Updated Exe's full kit",
		"<ntetag>NTE</> Gacha cosmetic rewards added: Blue Snow (Exe)",
		"<tag>NEW</> More of Chiz.Pink is now in Português (Brasil): elements, arc types, checklist tasks, and materials",
		"<tag color='#ffbd47'>FIX</> Fixed pulls on concurrent banners sometimes not being matched to the right banner",
	],
	"1.2.7": [
		"<ntetag>NTE</> Events Added for <itag color='#9e2525'>Patch 1.6</>",
		"<ntetag>NTE</> Preview Arcs: e8-Q# & The Flower Theater",
		"<ntetag>NTE</> Added Weekly Boss material: Smoldering Branches",
		"<tag>NEW</> Nitsa & Ellie can now be added in the planner",
	],
}
