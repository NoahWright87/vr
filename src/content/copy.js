/**
 * Site copy: the words people read on vr.noahwright.dev, kept in one place so
 * they are easy to find and rewrite.
 *
 * Every entry says who wrote it:
 *   - `author: "ai"`   — drafted by an AI assistant. Fair game for a rewrite.
 *   - `author: "noah"` — written (or rewritten and approved) by Noah. Leave it alone.
 *
 * When Noah rewrites an entry, change its `text` and flip `author` to "noah".
 * If he reads an AI entry and is happy with it as is, flipping `author` is enough.
 * New copy goes here too, marked "ai" until he's had a go at it.
 *
 * Two kinds of entry live here:
 *   - `site` and most of `about` are read straight from this file by the
 *     React pages (src/SiteChrome.jsx, src/About.jsx). Edit them here only.
 *   - Page titles and the game/prototype groups are mirrored from static HTML,
 *     because those pages are plain HTML with no build step that could read
 *     this file. When you change one of these, change the HTML too:
 *     tests/site-copy.test.js fails until the two match.
 *
 * Not moved yet (open PR):
 *   - `src/App.jsx`                      (home page intro, group titles, game cards)
 *   - `games/pistols-at-dawn/index.html` (title and intro)
 *   - `primitives/menus/index.html`      (title and tour text)
 * Left out on purpose: in-headset labels (a-text), one-word buttons, game data,
 * and status lines that the page's script rewrites while you play.
 *
 * Plain data only: no imports, so tools and tests can read it.
 */

/** @typedef {"ai" | "noah"} Author */
/** @typedef {{ readonly author: Author, readonly text: string }} CopyEntry */
/** @typedef {{ readonly [key: string]: CopyEntry | readonly CopyEntry[] | CopyTree }} CopyTree */

/** @satisfies {CopyTree} */
export const COPY = /** @type {const} */ ({
  /** Header and footer on every React page (src/SiteChrome.jsx). */
  site: {
    /** Also the home page's <title> in index.html (mirrored). */
    name: { author: "ai", text: "Noah's VR projects" },
    navAbout: { author: "ai", text: "About" },
    themeToLight: { author: "ai", text: "Switch to light mode" },
    themeToDark: { author: "ai", text: "Switch to dark mode" },
    /** Followed by " · © {year} Noah Wright". */
    footerTagline: { author: "ai", text: "WebXR, tested for Meta Quest 2 · Built with A-Frame" },
  },

  about: {
    /** Mirrored: about/index.html <title>. */
    title: { author: "ai", text: "About | Noah's VR projects" },
    eyebrow: { author: "ai", text: "About" },
    heading: { author: "ai", text: "A busy engineer's VR playground" },
    intro: {
      author: "ai",
      text: "I'm Noah Wright — a software engineer who never had the spare time to properly dig into VR development, until AI tooling made it possible to actually ship something in the gaps between everything else. This site is that playground.",
    },
    /** Followed by a link to noahwright.dev and a full stop. */
    moreProjects: { author: "ai", text: "More of my side projects live at" },
  },

  /** Mirrored from games/<folder>/index.html. */
  games: {
    cubePop: {
      title: { author: "ai", text: "Cube Pop | Noah's VR projects" },
      controls: {
        author: "ai",
        text: "Cube Pop — VR: point + trigger. Keyboard: WASD, mouse + click. Gamepad: sticks + A/RT. Mobile: joystick, drag + POP.",
      },
    },
    punchPop: {
      title: { author: "ai", text: "Punch Pop | Noah's VR projects" },
      controls: {
        author: "ai",
        text: "Punch Pop — VR: punch naturally. Keyboard: WASD + mouse, hold/release clicks. Gamepad: sticks + triggers. Mobile: joystick, drag + punch buttons.",
      },
      /** Shown in bold. */
      safety: { author: "ai", text: "Clear ~2x2m of real space before trying this in a headset." },
    },
    boundaries: {
      title: { author: "ai", text: "Boundary Lab | Noah's VR projects" },
      intro: {
        author: "ai",
        text: "Boundary + Haptics Lab — grab the orange cube with Grip. Enter its reach radius for a brief tactile cue; use the wrist watch (Tab) for boundary and controller-haptics tests, and the visor (`) for its settings.",
      },
    },
    expansiveSpaces: {
      title: { author: "ai", text: "Expansive Spaces | Noah's VR projects" },
      /** Follows the bold name and " · ". */
      tagline: { author: "ai", text: "Explore rooms and test movement effects." },
      intro: {
        author: "ai",
        text: "Explore connected rooms. Green floor = current room. Watch: movement settings and map.",
      },
      desktopControls: {
        author: "ai",
        text: "Desktop: WASD / Shift sprint / C crouch / Tab watch / ` visor / B binoculars / right-click aim / left-click shot.",
      },
    },
    impossibleSpaces: {
      /** The dash is mis-encoded in the HTML and really shows up like this in the tab. */
      title: { author: "ai", text: "Impossible Spaces â€” WebXR" },
      intro: {
        author: "ai",
        text: "Enter VR, save and confirm your area, then Watch → Generate level → Generate new rooms. Both generation styles and their settings are in that submenu. Each color is a different space.",
      },
      /** "RIDE" is bold. */
      elevator: {
        author: "ai",
        text: "Elevator: enter fully, then poke or point at RIDE. The doors close and the world outside changes.",
      },
      desktopHelp: {
        author: "ai",
        text: "Desktop only: WASD to walk, drag the scene to look, E to ride. The map shows how spaces reuse the same floor.",
      },
    },
    /** games/impossible-spaces/playground/index.html. Phase titles and status lines live in its main.ts. */
    impossiblePlayground: {
      title: { author: "ai", text: "Impossible Spaces · 2D playground" },
      reviewPrompt: { author: "ai", text: "Yellow is the final polygon. Use it?" },
      setupEyebrow: { author: "ai", text: "YOUR FLOOR, YOUR SHAPE" },
      setupHeading: { author: "ai", text: "A square is just the start." },
      setupInstructions: {
        author: "ai",
        text: "Tap to paint a spot, or hold and drag to paint more floor. Close a loop to fill its interior, or brush directly across gaps.",
      },
      setupNote: {
        author: "ai",
        text: "The filled 3 × 3 m starter stays part of your area. Painting only adds; Undo removes your last edit.",
      },
      generateEyebrow: { author: "ai", text: "02 / GENERATE" },
      generateHeading: { author: "ai", text: "Build some impossible spaces." },
      exploreEyebrow: { author: "ai", text: "03 / EXPLORE" },
      exploreHelp: {
        author: "ai",
        text: "Tap the map to walk toward a spot, or use WASD, arrows or the buttons below it. Walls block movement; follow doorways.",
      },
      exploreNote: {
        author: "ai",
        text: "Elevators change the outside only after closing. The player stays in place. Inspection shows full pieces that are hidden during normal walking.",
      },
    },
    magicHands: {
      title: { author: "ai", text: "Magic Hands | Noah's VR projects" },
      eyebrow: { author: "ai", text: "A hand tracking spell playground" },
      intro: { author: "ai", text: "Put the controllers down. Your hands are the magic." },
      arena: {
        author: "ai",
        text: "Ready to spar? Portal to the arena off to your right. Enemies stay inside. Block headbutts and slow orbs with your shield; a broken shield needs a second and a fresh palm-out pose. Damage flashes red, with no player HP. Raise fallen enemies with 🤘 + lift.",
      },
      spellsHeading: { author: "ai", text: "Learn the eight spells" },
      /**
       * How to cast each spell, in page order. Each follows the spell's bold
       * name and " — ": Lightning bolt, Farsight, Shield, Boulder fists,
       * Fireball, Telekinesis, Portal, Necromancy.
       */
      spells: [
        {
          author: "ai",
          text: "point your index finger and loosely curl the others. The blue guide averages the direction of your whole hand and index finger; a bright marker shows aim assistance. Fold your thumb roughly parallel to your finger and hold it there for weaker automatic bolts. Raise it to stop. Either hand works independently.",
        },
        {
          author: "ai",
          text: "touch fingertips above and the heels of your hands below to make a circle or diamond. Thumb contact and exact finger shapes do not matter. Bring the window close to your face for about 10× zoom, or extend your arms for about 2×.",
        },
        {
          author: "ai",
          text: "extend an open hand to roughly 80% of your arm's reach with the palm facing outward. Each hand makes a 0.5 m shield; bring both extended open hands within 40 cm for a 1 m shield. Retract to dismiss.",
        },
        {
          author: "ai",
          text: "close an empty fist and wait for stone to grow around it. Punch a nearby target or loose stone, then retract to punch again. Relax your hand to shed the boulder.",
        },
        {
          author: "ai",
          text: "briefly hold a cupped palm upward, or scoop a little, to gather fire. Throw or simply thrust forward; exact finger opening is unnecessary. Look toward the target to guide the throw. You can gather another immediately. Open palm-down at rest to dismiss it.",
        },
        {
          author: "ai",
          text: "point at a highlighted rune prop and pinch to lift. Yank your hand back, then open it like a glove to summon and catch the prop. Push forward to throw. Close then open to release, or turn an open catching hand palm-down. Gentle releases hover; thrown props settle and float back up. Close your hand or pinch around a nearby prop to grab it directly, even while wearing a boulder.",
        },
        {
          author: "ai",
          text: "bring your open hands close together at chest height, backs together and palms facing out. Look toward a destination; hand direction adds a small aiming bias. Simply spread your hands apart to open a rectangular doorway. Grab either side with a fist or pinch to keep it open, then pull back to travel, or step through. The exit faces your old location. Unheld portals shrink away. The back is solid; nested entrances show static.",
        },
        {
          author: "ai",
          text: "visit the small graveyard behind the starting point. Extend index + pinky and curl the middle/ring fingers (🤘); your thumb does not matter. Eligible graves glow. Look toward a grave and lift your upright hand to raise a skeleton. Up to three minions follow and wander nearby. Raising a fourth makes the oldest collapse and sink. Point the horns toward a marked target to order an attack; point down to call the group back.",
        },
      ],
      handTracking: {
        author: "ai",
        text: "Enable hand tracking on your Quest, then enter VR. Held spells survive brief hand occlusion for 1.5 seconds. Unseen hands cannot start new actions; lightning pauses until tracking returns.",
      },
      /** The three desktop paragraphs, in page order. */
      desktopHelp: [
        {
          author: "ai",
          text: "Desktop: drag to look, WASD to move. Space/click uses the right hand; Q uses the left. Lightning: hold to fire automatically. Boulders: hold to punch, release to retract. Fire: hold to scoop, release to throw; repeat without resetting. Telekinesis: hold to pinch, G yanks then opens a catching glove, T pushes to throw. Farsight: scroll or slide face distance. Shield: slide arm extension; H switches one/two hands.",
        },
        {
          author: "ai",
          text: "Portal: 7 brings both palms out. Look toward clear ground, then hold Space/click to spread the hands apart. Release Space, then hold G to grab a side and pull through.",
        },
        {
          author: "ai",
          text: "Necromancy: 8 makes horns. Turn toward the graveyard behind you; hold Space to lift and raise, then release to lower. Turn toward the targets and press G to point/attack, or T to point down/recall. Q lifts the left hand.",
        },
      ],
    },
    modelViewer: {
      title: { author: "ai", text: "3D Model Toybox | Noah's VR projects" },
      eyebrow: { author: "ai", text: "OPEN THE CHEST. MAKE A SCENE." },
      /** Inside the "Move & arrange" drop-down. */
      moveHelp: {
        author: "ai",
        text: "Grip in VR to pick up a toy; release to drop or throw. On desktop, look at a nearby toy and press F to grab/drop; T tosses it, R rotates it. WASD walks; drag to look. Tab opens the watch; backtick opens the visor. Menus: W/S move, D select, A back; or click to focus, click again to select.",
      },
    },
  },

  /** Mirrored from primitives/<folder>/index.html. */
  primitives: {
    actions: {
      title: { author: "ai", text: "Action Lab | Noah's VR projects" },
      help: {
        author: "ai",
        text: "Action Lab — VR: grab a gun off the table ahead (grip), trigger to fire, fling it to throw. Desktop: WASD/mouse, G/H grab gun (R/L), Space fire, T throw, Q hands up, click jab, right click uppercut, B brawl, Z/X swat a punch, ` visor.",
      },
    },
    multiplayer: {
      title: { author: "ai", text: "Multiplayer | Noah's VR projects" },
      help: {
        author: "ai",
        text: "Multiplayer — one person opens the watch (Tab) and picks Multiplayer › Host; the room code appears there. Everyone else sets that code under Multiplayer › Code and picks Join. Boxes ahead (F to grab) are shared. `: visor (spawn, reset).",
      },
    },
  },
});
