import { useState } from "react";
import { ChevronDown, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { BallFlightIcon } from "./components/BallFlightIcon";

type Category = "problem" | "intentional" | "contact" | "direction";

const categoryStyle: Record<
  Category,
  { pill: string; label: string; iconBg: string; border: string; causesColor: string; stepRing: string }
> = {
  problem: {
    pill: "bg-red-100 text-red-700",
    label: "Problem Shot",
    iconBg: "bg-red-50",
    border: "border-l-4 border-l-red-400",
    causesColor: "text-red-700",
    stepRing: "bg-red-100 text-red-700",
  },
  intentional: {
    pill: "bg-blue-100 text-blue-700",
    label: "Intentional Shot",
    iconBg: "bg-blue-50",
    border: "border-l-4 border-l-blue-400",
    causesColor: "text-blue-700",
    stepRing: "bg-blue-100 text-blue-700",
  },
  contact: {
    pill: "bg-amber-100 text-amber-700",
    label: "Contact Issue",
    iconBg: "bg-amber-50",
    border: "border-l-4 border-l-amber-400",
    causesColor: "text-amber-700",
    stepRing: "bg-amber-100 text-amber-700",
  },
  direction: {
    pill: "bg-purple-100 text-purple-700",
    label: "Direction Issue",
    iconBg: "bg-purple-50",
    border: "border-l-4 border-l-purple-400",
    causesColor: "text-purple-700",
    stepRing: "bg-purple-100 text-purple-700",
  },
};

const shotFixes = [
  {
    id: "slice",
    category: "problem" as Category,
    title: "Slice",
    subtitle: "Ball curves dramatically right (for right-handed golfers)",
    image:
      "https://images.unsplash.com/photo-1773338426284-7de9d703a506?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xmJTIwZ3JpcCUyMGhhbmRzJTIwY2x1YnxlbnwxfHx8fDE3Nzg4NDYxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    causesLabel: "Common Causes",
    causes: [
      "Open clubface at impact",
      "Outside-to-inside swing path (over the top)",
      "Weak grip — hands rotated too far to the left",
      "Weight staying on the back foot through impact",
    ],
    fixes: [
      {
        step: "Strengthen Your Grip",
        description:
          "Rotate both hands slightly to the right on the club. You should see 2–3 knuckles on your left hand at address. A stronger grip promotes a squarer clubface at impact.",
        tip: "Check your grip first — most slices start here.",
      },
      {
        step: "Check Your Alignment",
        description:
          "Align your feet, hips, and shoulders parallel to your target line. Many slicers aim far left to compensate for the curve, which makes the swing path worse.",
        tip: "Lay an alignment stick on the ground during practice to check your setup.",
      },
      {
        step: "Swing from the Inside",
        description:
          "Focus on swinging the club from inside the target line to the ball. Imagine hitting the ball toward right field. An outside-in path is the main engine of the slice.",
        tip: "Place a headcover just outside the ball — swing without hitting it.",
      },
      {
        step: "Release the Club",
        description:
          "Allow your hands and forearms to rotate through impact. Your right hand should roll over your left after contact, closing the clubface.",
        tip: "Practice slow half-swings focused on the forearm rotation through impact.",
      },
    ],
  },
  {
    id: "hook",
    category: "problem" as Category,
    title: "Hook",
    subtitle: "Ball curves dramatically left (for right-handed golfers)",
    image:
      "https://images.unsplash.com/photo-1776245293168-dac97aebf9b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxnb2xmJTIwZ3JpcCUyMGhhbmRzJTIwY2x1YnxlbnwxfHx8fDE3Nzg4NDYxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    causesLabel: "Common Causes",
    causes: [
      "Closed clubface at impact",
      "Excessive inside-to-outside swing path",
      "Strong grip — hands rotated too far to the right",
      "Excessive forearm and hand rotation through impact",
    ],
    fixes: [
      {
        step: "Weaken Your Grip",
        description:
          "Rotate both hands slightly to the left on the club. You should see only 1–2 knuckles on your left hand. This prevents the face from closing too aggressively.",
        tip: "Even a small grip change has a big effect — don't over-correct.",
      },
      {
        step: "Check Ball Position",
        description:
          "Move the ball slightly forward in your stance. A ball too far back promotes an exaggerated in-to-out path that closes the face.",
        tip: "For irons: just inside the lead heel. For driver: opposite the lead heel.",
      },
      {
        step: "Calm Your Hand Release",
        description:
          "Focus on keeping your lead wrist flat through impact rather than flipping or rolling the hands aggressively. The face should square gradually, not snap shut.",
        tip: "Feel like the back of your lead hand faces the target through impact.",
      },
      {
        step: "Swing More Left (Toward Target)",
        description:
          "If your path is too far in-to-out, focus on swinging slightly more toward your target line. Your divot should point at, or just left of, the target.",
        tip: "Exaggerating a slight out-to-in feel helps neutralize an over-the-inside path.",
      },
    ],
  },
  {
    id: "fade",
    category: "intentional" as Category,
    title: "Fade (Intentional)",
    subtitle: "Controlled left-to-right ball flight",
    image:
      "https://images.unsplash.com/photo-1575721087345-4cd6f2a157ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxnb2xmJTIwc3RhbmNlJTIwYWxpZ25tZW50JTIwZmVldCUyMHNldHVwfGVufDF8fHx8MTc3ODg0NjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    causesLabel: "How It Works",
    causes: [
      "Clubface is open relative to the swing path at impact",
      "Swing path is slightly outside-to-inside",
      "The difference between path and face angle produces left-to-right spin",
    ],
    fixes: [
      {
        step: "Open Your Stance",
        description:
          "Aim your feet and body slightly left of your actual target (5–15 yards for a moderate fade). Keep the clubface aimed at the target itself.",
        tip: "The more open the stance, the more the ball will fade.",
      },
      {
        step: "Weaken Grip Slightly",
        description:
          "Rotate both hands a bit to the left so the face stays slightly open relative to the path. You should see about 1–2 knuckles on your lead hand.",
        tip: "Only a subtle change is needed — don't over-rotate.",
      },
      {
        step: "Swing Along Your Body Line",
        description:
          "Swing along the line of your feet and shoulders (left of target). Trust the open clubface to start the ball at your actual target and curve right.",
        tip: "Don't aim the face left — only your body aligns left.",
      },
      {
        step: "Hold Off the Release",
        description:
          "Delay forearm rotation slightly through impact to keep the face open relative to the path. Your chest should face the target a little longer in the follow-through.",
        tip: "Feel like the back of your lead hand faces skyward longer through impact.",
      },
    ],
  },
  {
    id: "draw",
    category: "intentional" as Category,
    title: "Draw (Intentional)",
    subtitle: "Controlled right-to-left ball flight",
    image:
      "https://images.unsplash.com/photo-1713729151811-3e43a8cfe176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxnb2xmJTIwc3RhbmNlJTIwYWxpZ25tZW50JTIwZmVldCUyMHNldHVwfGVufDF8fHx8MTc3ODg0NjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    causesLabel: "How It Works",
    causes: [
      "Clubface is closed relative to the swing path at impact",
      "Swing path is slightly inside-to-outside",
      "The difference between path and face angle produces right-to-left spin",
    ],
    fixes: [
      {
        step: "Close Your Stance",
        description:
          "Aim your feet and body slightly right of your actual target (5–15 yards for a moderate draw). Keep the clubface aimed at the target.",
        tip: "The more closed the stance, the more draw you'll produce.",
      },
      {
        step: "Strengthen Grip Slightly",
        description:
          "Rotate both hands a bit to the right so the face closes slightly through impact. You should see 2.5–3 knuckles on your lead hand.",
        tip: "A stronger grip encourages a natural forearm rotation through the ball.",
      },
      {
        step: "Swing Along Your Body Line",
        description:
          "Swing along the line of your feet (right of target), creating an inside-to-outside path. The closed face relative to that path creates the draw spin.",
        tip: "Feel like you're hitting the ball out toward right field.",
      },
      {
        step: "Release Freely Through Impact",
        description:
          "Allow your forearms to rotate naturally through the ball, letting the face close to the path. Your right hand rolls over the left naturally after contact.",
        tip: "Don't hold the release back — trust a free swing to produce the draw.",
      },
    ],
  },
  {
    id: "fat",
    category: "contact" as Category,
    title: "Fat Shot",
    subtitle: "Club strikes the ground before the ball (heavy contact)",
    image:
      "https://images.unsplash.com/photo-1627307887011-8a5029b6adcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxnb2xmJTIwaXJvbiUyMGNvbnRhY3QlMjBiYWxsJTIwdHVyZiUyMGRpdm90fGVufDF8fHx8MTc3ODg0NjEwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    causesLabel: "Common Causes",
    causes: [
      "Early release — the club reaches the ground before the ball",
      "Weight staying on the back foot through impact",
      "Scooping motion — trying to 'help' the ball into the air",
      "Dipping or dropping the body during the downswing",
      "Ball position too far back in the stance",
    ],
    fixes: [
      {
        step: "Check Ball Position",
        description:
          "For irons, the ball should be just ahead of center — not too far back (which drops the arc behind the ball). Move it forward slightly if you're consistently hitting fat.",
        tip: "Use a club on the ground during practice to mark a consistent ball position.",
      },
      {
        step: "Shift Weight Forward",
        description:
          "At impact, 70–80% of your weight should be on your front foot. Keeping weight on the back foot is the most common fat shot cause — the arc bottoms out too early.",
        tip: "Feel like you're leaning toward the target through the hitting zone.",
      },
      {
        step: "Lead with Your Hands",
        description:
          "At impact, your hands should be ahead of the clubhead — this is called 'forward shaft lean.' It ensures the club hits the ball first, then the turf.",
        tip: "Think 'hands first, clubhead second' through the hitting zone.",
      },
      {
        step: "Ball-Then-Turf Drill",
        description:
          "Place a tee 2–3 inches in front of the ball (on the target side). Focus on striking the ball first, then clipping the tee. If you hit fat, you'll miss the tee entirely.",
        tip: "This is one of the best drills for training a proper descending strike.",
      },
      {
        step: "Maintain Your Spine Angle",
        description:
          "Avoid dipping or bending your knees excessively through the downswing. Dipping moves the arc forward and downward, causing the club to bottom out early.",
        tip: "Feel like your head stays at the same height from setup through impact.",
      },
    ],
  },
  {
    id: "thin",
    category: "contact" as Category,
    title: "Thin Shot",
    subtitle: "Club strikes the equator or above of the ball (skulled shots)",
    image:
      "https://images.unsplash.com/photo-1576220258822-153014832245?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxnb2xmJTIwZGl2b3QlMjBncm91bmQlMjBpbXBhY3QlMjBmYXR8ZW58MXx8fHwxNzc4ODQ2MTAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    causesLabel: "Common Causes",
    causes: [
      "Early extension — standing up during the downswing raises the arc",
      "Scooping or flipping — trying to lift the ball causes the arc to rise",
      "Looking up too early — head lifts and body follows before contact",
      "Ball position too far forward in the stance",
      "Poor balance or posture at setup",
    ],
    fixes: [
      {
        step: "Maintain Your Spine Angle",
        description:
          "Keep your spine angle consistent from setup through impact. If you stand up (early extension) during the downswing, the club bottoms out behind the ball and then rises into it.",
        tip: "Feel like your head stays at the same height until after the ball is struck.",
      },
      {
        step: "Check Ball Position",
        description:
          "If the ball is too far forward in your stance, your shoulders open up at address and your arc may peak before reaching it. For mid-irons, 2–3 inches inside the lead heel is correct.",
        tip: "Drop a club across your toes at address to check where the ball sits.",
      },
      {
        step: "Trust the Loft",
        description:
          "The club's loft is designed to get the ball airborne — you don't need to help it up. Hit down and through the ball. A proper descending blow with a lofted club produces natural lift.",
        tip: "Think 'down and through' — not 'up and out.'",
      },
      {
        step: "Stay Down Through Impact",
        description:
          "Resist the urge to look up early to see where the ball is going. Keep your eyes on the back of the ball through contact. Your body will follow your eyes.",
        tip: "Try to see your divot (or where the ball was) after contact — this keeps you down.",
      },
      {
        step: "Finish in Balance",
        description:
          "Thin shots often happen when you're off-balance. Work on a full, balanced finish with weight on your front foot. Poor balance causes the body to compensate mid-swing.",
        tip: "Hold your finish for 3 seconds — if you can't, your balance needs work.",
      },
    ],
  },
  {
    id: "push",
    category: "direction" as Category,
    title: "Push",
    subtitle: "Ball starts right of target and flies straight right (no curve)",
    image:
      "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxnb2xmJTIwc3dpbmclMjBkb3duc3dpbmclMjBpbXBhY3QlMjBiYWxsfGVufDF8fHx8MTc3ODg0NjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    causesLabel: "Common Causes",
    causes: [
      "Clubface square to the swing path, but path is too far right (inside-out)",
      "Exaggerated inside-to-outside swing path",
      "Body alignment aimed right of target without realizing it",
      "Ball too far back in the stance promotes an in-to-out path",
      "Hips sliding instead of rotating through impact",
    ],
    fixes: [
      {
        step: "Check Your Alignment",
        description:
          "A push often traces back to setup. Make sure your feet, hips, and shoulders are parallel to your target line — not angled right. This is the most common cause beginners miss.",
        tip: "Lay two alignment sticks on the ground: one for the ball-target line, one for your toes.",
      },
      {
        step: "Adjust Ball Position",
        description:
          "A ball too far back in your stance encourages the clubhead to approach too much from the inside. Move the ball slightly forward to promote a more neutral path at impact.",
        tip: "For driver, the ball should be opposite your lead heel.",
      },
      {
        step: "Rotate, Don't Slide",
        description:
          "If your hips slide toward the target instead of rotating, your hands lag and the clubface arrives open and pointing right. Focus on turning your hips so your belt buckle faces the target at finish.",
        tip: "Feel like you're 'spinning' your hips rather than shifting them sideways.",
      },
      {
        step: "Swing More Toward the Target",
        description:
          "Feel like you're swinging the club in the direction of your target — not out to the right. An overly in-to-out path sends the ball right even when the face is square to the path.",
        tip: "Imagine a target a little left of your actual target during practice swings.",
      },
    ],
  },
  {
    id: "pull",
    category: "direction" as Category,
    title: "Pull",
    subtitle: "Ball starts left of target and flies straight left (no curve)",
    image:
      "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xmJTIwc3dpbmclMjBkb3duc3dpbmclMjBpbXBhY3QlMjBiYWxsfGVufDF8fHx8MTc3ODg0NjEwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    causesLabel: "Common Causes",
    causes: [
      "Clubface square to the swing path, but path is too far left (outside-in)",
      "Over-the-top move in the downswing — club comes across the ball",
      "Body alignment aimed left of target",
      "Ball too far forward promotes open shoulders at setup",
      "Shoulders spinning out (level turn) instead of tilting on a proper plane",
    ],
    fixes: [
      {
        step: "Check Your Alignment",
        description:
          "Open shoulders at address (pointing left) encourage an outside-in path. Make sure feet, hips, and shoulders all run parallel to your target line — not aimed left.",
        tip: "Have a friend watch your setup or use video to confirm your alignment.",
      },
      {
        step: "Check Ball Position",
        description:
          "A ball too far forward in your stance naturally opens your shoulders at address, promoting an outside-in path. For irons, center to just inside the lead heel is correct.",
        tip: "Drop a club across your shoulders at address to check if they're open.",
      },
      {
        step: "Drop the Club Inside (Shallow the Path)",
        description:
          "On the downswing, feel the club 'drop' behind you rather than come over the top. This shallows the swing plane and produces a more neutral inside-out (or neutral) path.",
        tip: "Try the 'push cart' feel — imagine pushing the grip end down and behind you in the downswing.",
      },
      {
        step: "Tilt, Don't Spin Your Shoulders",
        description:
          "Shoulders that spin level (like a merry-go-round) on the downswing create an over-the-top path. Your lead shoulder should move down toward the ball on the backswing, creating a tilted plane.",
        tip: "Feel your lead shoulder move downward during the backswing, not just around.",
      },
      {
        step: "Delay the Release",
        description:
          "Flipping the hands early (casting) also steepens the path and pulls the ball left. Keep the angle between your wrists intact longer into the downswing before releasing.",
        tip: "Practice punch shots (abbreviated follow-through) to feel a controlled, late release.",
      },
    ],
  },
];

export default function App() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (id: string) => setExpanded((prev) => (prev === id ? null : id));

  return (
    <div className="size-full bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="text-5xl mb-3">⛳</div>
          <h1 className="text-3xl font-bold text-emerald-900 mb-2 tracking-tight">
            Golf Shot Fix Guide
          </h1>
          <p className="text-gray-500">
            Beginner-friendly fixes for your most common shot problems
          </p>
        </header>

        {/* Quick tip */}
        <div className="mb-6 bg-white/70 backdrop-blur-sm border border-emerald-200 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
          <span className="text-2xl mt-0.5">💡</span>
          <div>
            <p className="text-sm text-emerald-900">
              Tap any shot type to expand causes and fixes. Work on{" "}
              <strong>one fix at a time</strong> and be patient — swing changes
              take time and repetition to stick!
            </p>
          </div>
        </div>

        {/* Category legend */}
        <div className="flex flex-wrap gap-2 mb-6">
          {(
            [
              ["problem", "🔴"],
              ["intentional", "🔵"],
              ["contact", "🟠"],
              ["direction", "🟣"],
            ] as [Category, string][]
          ).map(([cat, dot]) => (
            <span
              key={cat}
              className={`text-xs px-2.5 py-1 rounded-full font-medium ${categoryStyle[cat].pill}`}
            >
              {dot} {categoryStyle[cat].label}
            </span>
          ))}
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {shotFixes.map((shot) => {
            const cs = categoryStyle[shot.category];
            const isOpen = expanded === shot.id;

            return (
              <div
                key={shot.id}
                className={`bg-white rounded-2xl shadow-sm overflow-hidden ${cs.border}`}
              >
                {/* Trigger */}
                <button
                  onClick={() => toggle(shot.id)}
                  className="w-full text-left px-5 py-4 flex items-center gap-4 hover:bg-gray-50/60 transition-colors"
                >
                  {/* Ball flight icon */}
                  <div className={`${cs.iconBg} rounded-xl p-2 flex-shrink-0`}>
                    <BallFlightIcon shot={shot.id} size={52} />
                  </div>

                  {/* Title block */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <h2 className="font-semibold text-gray-900">{shot.title}</h2>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cs.pill}`}>
                        {cs.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 leading-snug">{shot.subtitle}</p>
                  </div>

                  {/* Chevron */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0 text-gray-400"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                {/* Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="px-5 pb-6 space-y-5 border-t border-gray-100">
                        {/* Photo */}
                        <div className="rounded-xl overflow-hidden mt-4">
                          <ImageWithFallback
                            src={shot.image}
                            alt={`${shot.title} golf shot`}
                            className="w-full h-52 object-cover"
                          />
                        </div>

                        {/* Causes */}
                        <div>
                          <h3 className={`font-semibold text-sm uppercase tracking-wide mb-2 ${cs.causesColor}`}>
                            {shot.causesLabel}
                          </h3>
                          <ul className="space-y-1.5">
                            {shot.causes.map((cause, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                <span className={`mt-1 text-xs ${cs.causesColor}`}>▸</span>
                                {cause}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Fixes */}
                        <div>
                          <h3 className="font-semibold text-sm uppercase tracking-wide mb-3 text-emerald-700">
                            How to Fix It
                          </h3>
                          <div className="space-y-3">
                            {shot.fixes.map((fix, i) => (
                              <div
                                key={i}
                                className="bg-gray-50 rounded-xl p-4 flex gap-3"
                              >
                                {/* Step number */}
                                <div
                                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${cs.stepRing}`}
                                >
                                  {i + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-semibold text-sm text-gray-900 mb-1">
                                    {fix.step}
                                  </h4>
                                  <p className="text-sm text-gray-600 mb-2 leading-relaxed">
                                    {fix.description}
                                  </p>
                                  <div className="flex items-start gap-1.5 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
                                    <Lightbulb size={13} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                                    <p className="text-xs text-emerald-800 leading-relaxed">
                                      {fix.tip}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Footer card */}
        <div className="mt-8 bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-emerald-200 shadow-sm text-center">
          <div className="text-3xl mb-2">🏌️</div>
          <h3 className="font-semibold text-gray-900 mb-1">Practice Makes Progress</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Change one thing at a time and commit to at least a few hundred reps before moving
            on. Film your swing to see what's actually happening — your feel and your real won't
            always match!
          </p>
          <p className="text-xs text-gray-400 mt-3 italic">
            Consider working with a certified PGA instructor for personalized feedback.
          </p>
        </div>
      </div>
    </div>
  );
}
